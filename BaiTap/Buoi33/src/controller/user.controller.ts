import { Request, Response } from "express";
import { userServices } from "../service/user.service";

export const userController = {
    async findAll(req: Request, res: Response) {
        const data = await userServices.findAll();
        res.status(200);
        return res.json({
            message: "Get list user",
            data,
        });
    },
    async find(req: Request, res: Response){}

    create(res: Response, req: Request) {
        return res.json({});
    },
};
