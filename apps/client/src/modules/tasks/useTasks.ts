import { useEffect, useState } from "react"
import { getTasks } from "../../api/task.api"
import type { Task } from "../../api/task.api"
import type { AppError } from "../../api/http"

import {
  createTaskLocal,
  deleteTaskLocal
} from "../../local/repositories/taskRepository"

export function useTasks(slug: string) {
  const [tasks, setTasks] = useState<Task[]>(
    []
  )

  const [page, setPage] = useState(1)

  const [limit] = useState(10)

  const [total, setTotal] = useState(0)

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState<AppError | null>(null)

  const [isCreating, setIsCreating] =
    useState(false)

  const [isDeleting, setIsDeleting] =
    useState<string | null>(null)

  const [lastAction, setLastAction] =
    useState("")

  /*
  =================================
      LOAD TASKS
  =================================
  */

  async function loadTasks(
    pageNumber: number
  ) {
    try {
      setLoading(true)

      setError(null)

      const data = await getTasks(
        slug,
        pageNumber,
        limit
      )

      setTasks(data.tasks)

      setPage(data.page)

      setTotal(data.total)

      setLastAction(
        "Workspace synced"
      )
    } catch (err) {
      const e = err as AppError

      setError(e)
    } finally {
      setLoading(false)
    }
  }

  /*
  =================================
      CREATE TASK
  =================================
  */

  async function handleCreate(
    title: string,
    description?: string,
    priority?: string
  ) {
    try {
      setIsCreating(true)

      setError(null)

      const cleanTitle =
        title?.trim()

      if (!cleanTitle) {
        setError({
          code:
            "VALIDATION_ERROR",

          message:
            "Title is required",

          status: 400
        })

        return
      }

      await createTaskLocal(slug, {
        title: cleanTitle,

        description:
          description?.trim() || "",

        priority:
          priority ?? "MEDIUM"
      })

      setLastAction(
        "Task created successfully"
      )
    } catch (err) {
      const error = err as AppError

      setError(error)
    } finally {
      setIsCreating(false)
    }
  }

  /*
  =================================
      DELETE TASK
  =================================
  */

  async function handleDelete(
    id: string
  ) {
    if (!slug) return

    try {
      setIsDeleting(id)

      await deleteTaskLocal(
        slug,
        id
      )

      setLastAction(
        "Task removed"
      )
    } catch (err) {
      const error = err as AppError

      setError(error)
    } finally {
      setIsDeleting(null)
    }
  }

  /*
  =================================
      INITIAL LOAD
  =================================
  */

  useEffect(() => {
    loadTasks(1)
  }, [slug])

  /*
  =================================
      RETURN
  =================================
  */

  return {
    tasks,

    page,
    setPage,

    total,
    limit,

    loading,

    error,

    isCreating,

    isDeleting,

    lastAction,

    loadTasks,

    handleCreate,

    handleDelete
  }
}