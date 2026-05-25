import { Redis } from "ioredis";

const redisUrl = process.env.REDIS_URL;

export const redis = redisUrl
  ? new Redis(redisUrl, {
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,
      lazyConnect: false,

      retryStrategy(times) {
        const delay = Math.min(times * 200, 2000);

        console.log(
          `[redis] reconnect attempt ${times}, retrying in ${delay}ms`
        );

        return delay;
      },
    })
  : null;

if (redis) {
  redis.on("connect", () => {
    console.log("[redis] connected");
  });

  redis.on("ready", () => {
    console.log("[redis] ready");
  });

  redis.on("reconnecting", () => {
    console.log("[redis] reconnecting...");
  });

  redis.on("error", (err: Error) => {
    console.error("[redis] error:", err.message);
  });

  redis.on("close", () => {
    console.warn("[redis] connection closed");
  });
} else {
  console.warn("[redis] disabled (REDIS_URL missing)");
}