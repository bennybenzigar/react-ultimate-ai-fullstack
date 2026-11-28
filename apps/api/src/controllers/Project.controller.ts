import { NextFunction, Request, Response } from "express";
import {
  createProjectSchema,
  updatedProjectSchema,
} from "../Validators/ProjectValidator.js";
import { success } from "zod";
import Project from "../models/project.model.js";
import mongoose from "mongoose";
import { error } from "console";

// CREATE PROJECT
export async function createProject(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const validation = createProjectSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid project data",
        errors: validation.error.flatten(),
      });
    }

    const project = await Project.create(validation.data);

    return res.status(201).json({
      success: true,
      message: "Project created sucessfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
}

// get all projects

export async function getProjects(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const projects = await Project.find().sort({
      createdAt: -1,
    });
    return res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
}

//  Get project by id

export async function getProjectById(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const projectId = String(req.params.id);

    if (!mongoose.isValidObjectId(projectId)) {
      return res.status(400).json({
        success: false,
        message: "Invdalid project id",
      });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(400).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
}

// update Project

export async function updateProject(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const projectId = String(req.params.id);

    if (!mongoose.isValidObjectId(projectId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project id",
      });
    }

    const validation = updatedProjectSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid project update",
        error: validation.error.flatten(),
      });
    }

    const project = await Project.findByIdAndUpdate(
      projectId,
      { $set: validation.data },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project updated sucessfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
}

// Delete project

export async function deleteProject(req:Request, res:Response, next:NextFunction){


    try{

        const projectId= String(req.params.id)

        if(!mongoose.isValidObjectId(projectId)){
            return res.status(400).json({
                success:false,
                message:"Invalid project id"
            })
        }

         const project = await Project.findByIdAndDelete(projectId)

         if(!project){
            return res.status(404).json({
                success:false,
                message:"Project not found"
            })
         }

         return res.status(200).json({
            success:true,
            message:"Project deleted sucessfully"
         })


    }
    catch(error){

        next(error)
    }
}