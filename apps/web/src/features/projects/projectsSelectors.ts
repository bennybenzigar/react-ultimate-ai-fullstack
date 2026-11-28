import { createSelector } from "@reduxjs/toolkit"

import type { RootState } from "../../app/store"

const selectProjects = (state: RootState) => state.projects?.items

// Calculate project statistics
export const selectProjectStats = createSelector(
  [selectProjects],

  (projects) => {
    return {
      totalProjects: projects.length,

      inProgressProjects: projects.filter(
        (project) => project.status === "IN_PROGRESS"
      ).length,

      completedProjects: projects.filter(
        (project) => project.status === "COMPLETED"
      ).length,

      onHoldProjects: projects.filter(
        (project) => project.status === "ON_HOLD"
      ).length,

      planningProjects: projects.filter(
        (project) => project.status === "PLANNING"
      ).length,
    }
  }
)


export const selectFilteredProjects = createSelector(
  [
    selectProjects,
    (_state: RootState, searchTerm: string) => searchTerm,
    (_state: RootState, _searchTerm: string, statusFilter: string) =>
      statusFilter,
    (
      _state: RootState,
      _searchTerm: string,
      _statusFilter: string,
      sortBy: string
    ) => sortBy,
  ],

  (projects, searchTerm, statusFilter, sortBy) => {
    const search = searchTerm.trim().toLowerCase()

    return projects
      .filter((project) => {
        return (
          project.name.toLowerCase().includes(search) ||
          project.description.toLowerCase().includes(search)
        )
      })
      .filter((project) => {
        return statusFilter === "ALL" ||
          project.status === statusFilter
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "NAME":
            return a.name.localeCompare(b.name)

          case "PROGRESS":
            return b.progress - a.progress

          case "NEWEST":
          default:
            return b.id.localeCompare(a.id)
        }
        
      })
  }
)