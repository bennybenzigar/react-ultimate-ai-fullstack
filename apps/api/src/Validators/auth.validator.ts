import {z} from "zod";
export const registerSchema =z.object({
    name:z.string()
    .trim()
      .min(2, "Name must contain at least 2 characters")
      .max(80, "Name cannot exceed 80 characters"),

    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Please enter a valid email address")
      .max(254, "Email is too long"),
    
      password:z.string()
       .min(8, "Password must contain at least 8 characters")
      .max(72, "Password cannot exceed 72 characters")
      .refine((value)=> new TextEncoder().encode(value).length<=72,
     "Password must not exceed 72 UTF-8 bytes"
    )
}).strict();

export type RegisterInput= z.infer<typeof registerSchema>

export const loginSchema=z.object({
   email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Please enter a valid email address"),

      password:z.string()
      .min(1, "Password is required")
      .max(72, "Invalid password")
}).strict();

export type LoginInput =z.infer<typeof loginSchema>