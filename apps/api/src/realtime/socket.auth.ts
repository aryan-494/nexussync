import { Socket } from "socket.io";
import jwt from "jsonwebtoken";

import { loadConfig } from "../config.js";

import {
  ACCESS_TOKEN_COOKIE,
} from "../modules/auth/auth.types.js";

type Next = (err?: any) => void;

/* =================================
   PARSE COOKIES
================================= */

function parseCookies(cookieHeader?: string) {

  const cookies: Record<string, string> = {};

  if (!cookieHeader) {
    return cookies;
  }

  cookieHeader.split(";").forEach((cookie) => {

    const [key, ...rest] =
      cookie.trim().split("=");

    cookies[key] = decodeURIComponent(
      rest.join("=")
    );
  });

  return cookies;
}

/* =================================
   SOCKET AUTH MIDDLEWARE
================================= */

export function socketAuthMiddleware(
  socket: Socket,
  next: Next
) {
  try {

    const config = loadConfig();

    const cookieHeader =
      socket.handshake.headers.cookie;

    // DO NOT LOG TOKENS IN PRODUCTION
    console.log("[socket] auth request");

    const cookies =
      parseCookies(cookieHeader);

    const token =
      cookies[ACCESS_TOKEN_COOKIE];

    /* =================================
       TOKEN CHECK
    ================================= */

    if (!token) {

      console.log("[socket] no token");

      return next(
        new Error("Unauthorized")
      );
    }

    /* =================================
       VERIFY JWT
    ================================= */

    const payload = jwt.verify(
      token,
      config.auth.jwtSecret
    ) as jwt.JwtPayload;

    /* =================================
       PAYLOAD VALIDATION
    ================================= */

    if (!payload?.sub) {

      console.log(
        "[socket] invalid token payload"
      );

      return next(
        new Error("Unauthorized")
      );
    }

    /* =================================
       ATTACH USER TO SOCKET
    ================================= */

    (socket as any).user = {
      id: payload.sub as string,
      email: payload.email as string,
    };

    console.log(
      "[socket] authenticated:",
      payload.sub
    );

    next();

  } catch (err) {

    console.error(
      "[socket] auth failed:",
      err
    );

    return next(
      new Error("Unauthorized")
    );
  }
}