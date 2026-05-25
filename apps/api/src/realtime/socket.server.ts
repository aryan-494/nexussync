import { Server as HttpServer } from "http";
import { Server as IOServer } from "socket.io";
import { RateLimiterMemory } from "rate-limiter-flexible";

import { socketAuthMiddleware } from "./socket.auth.js";
import { initChangeStreams } from "./socket.events.js";

import {
  addUserToWorkspace,
  removeUserFromWorkspace,
  getUsersInWorkspace,
} from "./presence.js";

import { WorkspaceModel } from "../db/models/workspace.model.js";

let io: IOServer | null = null;

/* =================================
   RATE LIMITER (SOCKET)
================================= */

const connectionLimiter = new RateLimiterMemory({
  points: 20,
  duration: 60,
});

/* =================================
   INIT SOCKET SERVER
================================= */

export function initSocketServer(server: HttpServer) {
  io = new IOServer(server, {
    cors: {
      origin: process.env.FRONTEND_URL,
      credentials: true,
    },

    transports: ["websocket"],

    pingTimeout: 20000,
    pingInterval: 25000,
  });

  console.log("[socket] server initialized");

  /* =================================
     SOCKET RATE LIMITING
  ================================= */

  io.use(async (socket, next) => {
    try {
      const ip = socket.handshake.address;

      await connectionLimiter.consume(ip);

      next();
    } catch {
      console.log(
        "❌ Socket rate limit hit:",
        socket.handshake.address
      );

      next(new Error("Too many connections"));
    }
  });

  /* =================================
     AUTH MIDDLEWARE
  ================================= */

  io.use(socketAuthMiddleware);

  /* =================================
     CHANGE STREAMS INIT (ONCE)
  ================================= */

  initChangeStreams();

  /* =================================
     CONNECTION HANDLER
  ================================= */

  io.on("connection", (socket) => {
    console.log(`[socket] client connected: ${socket.id}`);

    socket.on("error", (err) => {
      console.error("[socket] error:", err);
    });

    // track workspaces per socket
    (socket as any).joinedWorkspaces = new Set<string>();

    /* ===============================
       JOIN WORKSPACE
    =============================== */

    socket.on(
      "JOIN_WORKSPACE",
      async (workspaceSlug: string) => {
        try {
          const userId = (socket as any).user?.id;

          if (!userId) {
            console.log("[socket] missing userId");
            return;
          }

          const joined =
            (socket as any).joinedWorkspaces;

          // prevent duplicate joins
          if (joined.has(workspaceSlug)) {
            return;
          }

          /* ===============================
             VERIFY WORKSPACE ACCESS
          =============================== */

          const workspace =
            await WorkspaceModel.findOne({
              slug: workspaceSlug,
            }).select("_id");

          if (!workspace) {
            console.log(
              `[socket] workspace not found: ${workspaceSlug}`
            );
            return;
          }

          const room = `workspace:${workspaceSlug}`;

          socket.join(room);

          joined.add(workspaceSlug);

          console.log(
            `[socket] user ${userId} joined ${room}`
          );

          /* ===============================
             PRESENCE
          =============================== */

          await addUserToWorkspace(
            workspaceSlug,
            userId
          );

          const users =
            await getUsersInWorkspace(workspaceSlug);

          console.log(
            "[presence] users in",
            workspaceSlug,
            users
          );

          io?.to(room).emit("PRESENCE_UPDATE", {
            workspaceSlug,
            users,
          });

        } catch (err) {
          console.error(
            "[socket] JOIN_WORKSPACE error:",
            err
          );
        }
      }
    );

    /* ===============================
       TEST EVENT (DEBUG)
    =============================== */

    socket.on(
      "TEST_EVENT",
      (workspaceSlug: string) => {
        try {
          const room = `workspace:${workspaceSlug}`;

          console.log(
            "[socket] test emit to:",
            room
          );

          io?.to(room).emit("TASK_CHANGED", {
            workspaceSlug,
            type: "TASK_CHANGED",
          });

        } catch (err) {
          console.error(
            "[socket] TEST_EVENT error:",
            err
          );
        }
      }
    );

    /* ===============================
       DISCONNECT
    =============================== */

    socket.on("disconnect", async (reason) => {
      try {
        const userId = (socket as any).user?.id;

        const workspaces =
          (socket as any).joinedWorkspaces || [];

        for (const workspaceSlug of workspaces) {

          await removeUserFromWorkspace(
            workspaceSlug,
            userId
          );

          const users =
            await getUsersInWorkspace(workspaceSlug);

          io?.to(
            `workspace:${workspaceSlug}`
          ).emit("PRESENCE_UPDATE", {
            workspaceSlug,
            users,
          });
        }

        console.log(
          `[socket] client disconnected: ${socket.id} reason=${reason}`
        );

      } catch (err) {
        console.error(
          "[socket] disconnect error:",
          err
        );
      }
    });
  });
}

/* =================================
   GET IO INSTANCE
================================= */

export function getIO(): IOServer {
  if (!io) {
    throw new Error(
      "Socket.io not initialized"
    );
  }

  return io;
}