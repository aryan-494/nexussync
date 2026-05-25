import { redis } from "./redis.js";

function getKey(workspaceSlug: string) {
  return `presence:workspace:${workspaceSlug}`;
}

/**
 * Add user to workspace presence set
 */
export async function addUserToWorkspace(
  workspaceSlug: string,
  userId: string
): Promise<void> {
  try {
    if (!redis) {
      console.warn("[presence] redis unavailable");
      return;
    }

    await redis.sadd(getKey(workspaceSlug), userId);

    console.log(
      `[presence] user ${userId} joined workspace:${workspaceSlug}`
    );
  } catch (error) {
    console.error("[presence] addUserToWorkspace error:", error);
  }
}

/**
 * Remove user from workspace presence set
 */
export async function removeUserFromWorkspace(
  workspaceSlug: string,
  userId: string
): Promise<void> {
  try {
    if (!redis) {
      console.warn("[presence] redis unavailable");
      return;
    }

    await redis.srem(getKey(workspaceSlug), userId);

    console.log(
      `[presence] user ${userId} left workspace:${workspaceSlug}`
    );
  } catch (error) {
    console.error("[presence] removeUserFromWorkspace error:", error);
  }
}

/**
 * Get all online users in workspace
 */
export async function getUsersInWorkspace(
  workspaceSlug: string
): Promise<string[]> {
  try {
    if (!redis) {
      console.warn("[presence] redis unavailable");
      return [];
    }

    const users = await redis.smembers(getKey(workspaceSlug));

    return users ?? [];
  } catch (error) {
    console.error("[presence] getUsersInWorkspace error:", error);
    return [];
  }
}

/**
 * Check if user is online in workspace
 */
export async function isUserOnline(
  workspaceSlug: string,
  userId: string
): Promise<boolean> {
  try {
    if (!redis) return false;

    const exists = await redis.sismember(
      getKey(workspaceSlug),
      userId
    );

    return exists === 1;
  } catch (error) {
    console.error("[presence] isUserOnline error:", error);
    return false;
  }
}

/**
 * Clear workspace presence
 * Useful for cleanup/testing
 */
export async function clearWorkspacePresence(
  workspaceSlug: string
): Promise<void> {
  try {
    if (!redis) return;

    await redis.del(getKey(workspaceSlug));

    console.log(
      `[presence] cleared workspace:${workspaceSlug}`
    );
  } catch (error) {
    console.error("[presence] clearWorkspacePresence error:", error);
  }
}