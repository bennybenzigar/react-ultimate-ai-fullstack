import z from "zod";

const projectStatuses = [
  "PLANNING",
  "IN_PROGRESS",
  "COMPLETED",
  "ON_HOLD",
] as const


export const createProjectSchema=z.object({
    name:z.string().trim().min(3).max(100),
    description:z.string().trim().max(1000).default(""),
     status: z.enum(projectStatuses).default("PLANNING"),
     progress:z.number().min(0).max(100).default(0),
     dueDate:z.string().trim().default("Not Set")
})

export const updatedProjectSchema= createProjectSchema.partial().refine((data)=>Object.keys(data).length>0,{
    message:"At least one field is required for an update"
})