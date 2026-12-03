// import { ErrorRequestHandler } from "express";

import ApiError from "../utils/ApiError.js";
import type { NextFunction, Request, Response } from "express";

// const errorHandler :ErrorRequestHandler = ()

export const errorHandler = (
    err: ApiError,
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    let status = 500;
   
    return res.status(err.status || status).json({
        message: err.message ?? "Server Error",
        success: false,
        ...(err.errors ? { errors: err.errors } : {}),
    });
};
