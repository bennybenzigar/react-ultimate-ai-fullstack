import mongoose, { Schema } from "mongoose";
import { email } from "zod";


export type UserRole = "ADMIN" | "MANAGER" | "USER";

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  isEmailVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>({
  name: {
    type: String,
    required: true,
    trim: true,
    minLength: 2,
    maxlength: 80,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    maxlength: 254,
  },
  passwordHash: {
    type: String,
    required: true,
    select: false,
  },
  role: {
    type: String,
    enum: ["ADMIN", "MANAGER", "USER"],
    default: "USER",
  },
  isEmailVerified: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
},
 {
    timestamps: true,
  });

// email must be unique across all users

// userSchema.index({email:1},{unique:true});

const User= mongoose.models.User||mongoose.model<IUser>("User", userSchema);

export default User