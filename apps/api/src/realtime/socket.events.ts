import { getIO } from "./socket.server.js";
import { TaskModel } from "../db/models/task.model.js";
import { WorkspaceModel } from "../db/models/workspace.model.js";

let isInitialized = false;

export function initChangeStreams() {

  // prevent duplicate change streams
  if (isInitialized) {
    console.log("[socket] change streams already initialized");
    return;
  }

  isInitialized = true;

  console.log("[socket] initializing change streams...");

  const changeStream = TaskModel.watch([], {
    fullDocument: "updateLookup",
  });

  /* =================================
     CHANGE EVENT
  ================================= */

  changeStream.on("change", async (change) => {
    try {

      const fullDoc = change.fullDocument;

      if (!fullDoc) {
        return;
      }

      const workspaceId = fullDoc.workspaceId;

      if (!workspaceId) {
        return;
      }

      /* =================================
         FETCH WORKSPACE SLUG
      ================================= */

      const workspace = await WorkspaceModel
        .findById(workspaceId)
        .select("slug");

      if (!workspace) {
        console.log(
          "[socket] workspace not found for task change"
        );
        return;
      }

      const slug = workspace.slug;

      const room = `workspace:${slug}`;

      console.log(
        `[socket] DB change → emitting TASK_CHANGED to ${room}`
      );

      const io = getIO();

      io.to(room).emit("TASK_CHANGED", {
        workspaceSlug: slug,
        type: "TASK_CHANGED",
      });

    } catch (err) {
      console.error(
        "[socket] change stream error:",
        err
      );
    }
  });

  /* =================================
     ERROR HANDLING
  ================================= */

  changeStream.on("error", (err) => {
    console.error(
      "[socket] change stream connection error:",
      err
    );
  });

  /* =================================
     CLOSE HANDLING
  ================================= */

  changeStream.on("close", () => {
    console.warn(
      "[socket] change stream closed"
    );

    isInitialized = false;
  });

  /* =================================
     END HANDLING
  ================================= */

  changeStream.on("end", () => {
    console.warn(
      "[socket] change stream ended"
    );

    isInitialized = false;
  });
}