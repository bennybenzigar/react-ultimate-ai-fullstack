import mongoose, { Schema } from "mongoose";

const projectStatuses = [
  "PLANNING",
  "IN_PROGRESS",
  "COMPLETED",
  "ON_HOLD",
] as const;

export type ProjectStatus = (typeof projectStatuses)[number];

export interface ProjectDocument {
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<ProjectDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minLength: 3,
      maxLength: 100,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    status: {
      type: String,
      enum: projectStatuses,
      default: "PLANNING",
    },
    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    dueDate: {
      type: String,
      default: "Not set",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);


const Project =mongoose.model<ProjectDocument>(
    "Project",
    projectSchema
)

export default Project