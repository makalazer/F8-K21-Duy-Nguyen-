import { Request, Response, NextFunction } from "express";

import { ZodError, ZodType } from "zod";

type Source = "body" | "params" | "query";
export const validate = (schema: ZodType, source: Source = "body") => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await schema.parseAsync(req[source]);
            if (source === "body") {
                req.body = data;
            } else {
                Object.defineProperty(req, source, {
                    value: data,
                    writable: true,
                    configurable: true,
                });
            }
            next();
        } catch (error) {
            console.log(error);
            if (error instanceof ZodError) {
                console.log(error.issues);
                const errors = error.issues.map((err) => {
                    return {
                        location: source,
                        field: err.path[0],
                        message: err.message,
                    };
                });

                console.log(errors);

                return res.status(400).json({
                    success: false,
                    message: "Dữ liệu không hợp lệ",
                    errors,
                });
            }

            return next(error);
        }
    };
};
