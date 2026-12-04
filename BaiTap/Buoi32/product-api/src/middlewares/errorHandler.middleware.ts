import type { NextFunction, Request, Response } from "express";
import ApiError from "../utils/ApiError.js";

export const errorHandler = (
    err: unknown,
    req: Request,
    res: Response,
    _next: NextFunction,
) => {
    if (
        typeof err === "object" &&
        err !== null &&
        "type" in err &&
        err.type === "entity.parse.failed"
    ) {
        return res.status(400).json({
            success: false,
            message: "Body không phải JSON hợp lệ",
        });
    }

    if (err instanceof ApiError) {
        return res.status(err.status).json({
            success: false,
            message: err.message,
            ...(err.errors ? { errors: err.errors } : {}),
        });
    }

    console.error(err);
    return res.status(500).json({
        success: false,
        message: "Lỗi máy chủ",
    });
};
