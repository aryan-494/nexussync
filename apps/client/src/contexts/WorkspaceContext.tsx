import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo
} from "react"

import type { ReactNode } from "react"

import { useLocation } from "react-router-dom"

import { getWorkspaces } from "../api/workspace.api"

import type { Workspace } from "../api/workspace.api"

import { useAuth } from "./AuthContext"

import type { AppError } from "../api/http"

import {
  startSyncEngine,
  stopSyncEngine
} from "../local/sync/syncEngine"

type WorkspaceContextType = {
  workspaces: Workspace[]

  workspaceCount: number

  empty: boolean

  loading: boolean

  initialized: boolean

  activeWorkspace?: Workspace

  getWorkspaceBySlug: (
    slug: string
  ) => Workspace | undefined
}

const WorkspaceContext =
  createContext<
    WorkspaceContextType | undefined
  >(undefined)

export function WorkspaceProvider({
  children
}: {
  children: ReactNode
}) {
  const { isAuthenticated } =
    useAuth()

  const location = useLocation()

  const [workspaces, setWorkspaces] =
    useState<Workspace[]>([])

  const [loading, setLoading] =
    useState(true)

  const [initialized, setInitialized] =
    useState(false)

  /* =================================
      LOAD WORKSPACES
  ================================= */

  useEffect(() => {
    if (!isAuthenticated) {
      setWorkspaces([])

      setLoading(false)

      return
    }

    async function loadWorkspaces() {
      try {
        setLoading(true)

        const data =
          await getWorkspaces()

        setWorkspaces(data)
      } catch (error) {
        const err =
          error as AppError

        console.error(
          "Workspace fetch error:",
          err
        )
      } finally {
        setLoading(false)

        setInitialized(true)
      }
    }

    loadWorkspaces()
  }, [isAuthenticated])

  /* =================================
      HELPERS
  ================================= */

  const getWorkspaceBySlug =
    useCallback(
      (slug: string) => {
        return workspaces.find(
          (w) => w.slug === slug
        )
      },
      [workspaces]
    )

  /* =================================
      ACTIVE WORKSPACE
  ================================= */

  const activeWorkspace =
    useMemo(() => {
      const match =
        location.pathname.match(
          /\/w\/([^/]+)/
        )

      const slug = match?.[1]

      if (!slug) return undefined

      return getWorkspaceBySlug(slug)
    }, [
      location.pathname,
      getWorkspaceBySlug
    ])

  /* =================================
      SYNC ENGINE LIFECYCLE
  ================================= */

  useEffect(() => {
    if (!isAuthenticated) return

    if (!activeWorkspace?.slug) return

    console.log(
      "Starting sync engine for workspace:",
      activeWorkspace.slug
    )

    startSyncEngine(
      activeWorkspace.slug
    )

    return () => {
      console.log(
        "Stopping sync engine"
      )

      stopSyncEngine()
    }
  }, [
    isAuthenticated,
    activeWorkspace?.slug
  ])

  /* =================================
      DERIVED STATE
  ================================= */

  const workspaceCount =
    workspaces.length

  const empty =
    workspaces.length === 0

  /* =================================
      PROVIDER
  ================================= */

  return (
    <WorkspaceContext.Provider
      value={{
        workspaces,

        workspaceCount,

        empty,

        loading,

        initialized,

        activeWorkspace,

        getWorkspaceBySlug
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  )
}

export function useWorkspace() {
  const context =
    useContext(WorkspaceContext)

  if (!context) {
    throw new Error(
      "useWorkspace must be used within WorkspaceProvider"
    )
  }

  return context
}