
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useDevelopmentStore } from "../development/development.store";
import { isContextReady } from "../development/context-setup";

import { assertNoNestedChildren, registerNestedProject, unlinkNestedProject, readNestedCatalog } from "./nested-projects";
import type { NestedProject, CreateNestedProjectInput } from "./nested-projects";

import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from "./projects.types";

interface ProjectsState {
  projects: Project[];
  nestedProjects: NestedProject[];
  addNestedProject: (input: CreateNestedProjectInput) => string;
  unlinkNestedProject: (id: string) => void;

  addProject: (input: CreateProjectInput) => string;
  updateProject: (
    id: string,
    changes: UpdateProjectInput
  ) => void;
  deleteProject: (id: string) => void;
  recoverProject: (id:string,name:string) => void;
}

export const useProjectsStore = create<ProjectsState>()(
  persist(
    (set) => ({
      projects: [],
      nestedProjects: [],
      addNestedProject: (input) => {
        const id = crypto.randomUUID();
        set(state => ({nestedProjects:registerNestedProject(state.projects,state.nestedProjects,input,id,new Date().toISOString())}));
        return id;
      },
      unlinkNestedProject: (id) => set(state => ({nestedProjects:unlinkNestedProject(state.projects,state.nestedProjects,id)})),

      addProject: (input) => {
        const id = crypto.randomUUID();

        set((state) => ({
          projects: [
            ...state.projects,
            {
              ...input,
              id,
              status: "planning",
              createdAt: new Date().toISOString(),
              completedAt: null,
            },
          ],
        }));

        return id;
      },

      updateProject: (id, changes) =>
        set((state) => ({
          projects: state.projects.map((project) => {
            if (project.id !== id) return project;

            const workspace = useDevelopmentStore.getState().projects[id];
            if (changes.status === "active" && project.status !== "active" && workspace?.setup && !workspace.setup.managed && !isContextReady(workspace)) return project;
            const status = changes.status ?? project.status;

            return {
              ...project,
              ...changes,
              completedAt:
                status === "completed"
                  ? project.completedAt ??
                    new Date().toISOString()
                  : null,
            };
          }),
        })),

      recoverProject: (id,name) => {
        const w=useDevelopmentStore.getState().projects[id];
        if(!w?.binding?.handleId?.startsWith('agent:')||!name.trim()||name.length>100) throw Error('No hay una ficha recuperable.');
        set(state=>{if(state.projects.some(p=>p.id===id)||readNestedCatalog(state.projects,state.nestedProjects).some(p=>p.id===id))throw Error('La ficha ya existe.');return {projects:[...state.projects,{id,name,description:'',color:'#873cff',goalId:null,dueDate:null,status:'active',createdAt:w.binding!.boundAt,completedAt:null}]};});
      },
      deleteProject: (id) =>
        set((state) => {
          assertNoNestedChildren(state.projects,state.nestedProjects,id);
          return {projects: state.projects.filter(project => project.id !== id)};
        }),
    }),
    {
      name: "silvana-projects",
    }
  )
);
