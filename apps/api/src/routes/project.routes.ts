import { Router  } from "express";
import { createProject, deleteProject, getProjectById, getProjects, updateProject } from "../controllers/Project.controller.js";

const router:Router=Router()

router.get('/', getProjects)
router.post('/', createProject)
router.get('/:id',getProjectById)
router.delete('/:id', deleteProject)
router.put("/:id", updateProject)

export default router