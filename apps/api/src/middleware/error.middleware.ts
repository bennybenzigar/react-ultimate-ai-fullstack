import { ErrorRequestHandler } from "express";
import { Request,Response,NextFunction  } from "express";
import mongoose from "mongoose";
import { success } from "zod";
export const errorHandler:ErrorRequestHandler=(
   error:unknown,
   _req: Request,
   res:Response,
   _next:NextFunction
)=>{

    console.error(error)


    if(error instanceof mongoose.Error.ValidationError){
        res.status(400).json({
            success:false,
            message:"Database validation failed"
        })
        return
    }

    if(error instanceof mongoose.Error.CastError){
        res.status(400).json({
            success:false,
            message:"Invalid database value"
        })
    }

    const message = error instanceof Error?error.message:"Internal server error"

    res.status(500).json({
        success:false,
        message:process.env.NODE_ENV==="production"? "Internal server error":message
    })

}