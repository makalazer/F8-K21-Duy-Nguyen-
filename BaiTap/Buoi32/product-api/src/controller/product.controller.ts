import { Request, Response } from "express";
import { productModel } from "../models/product.model.js";
import { createProductSchema } from "../validations/product.validation.js";

export const productController = {
    async findAll(req: Request, res: Response) {
        res.status(200);
        const data = await productModel.findAll();
        return res.json({
            message: "Get list product",
            data,
        });
    },
    async find(req: Request, res: Response) {
        res.status(200);
        const { id } = req.params;
        const data = await productModel.find(+id);
        return res.json({
            message: "Get product",
            data,
        });
    },

    async create(req: Request, res: Response) {
        const data = await productModel.create(req.body);
        return res.json({
            message: "add new product success",
            data,
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const updateData = req.body;
        const data = await productModel.update(updateData, +id);
        return res.json({
            message: "Update product successful",
            data,
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await productModel.delete(+id);
        return res.json({
            message: "Delete product successful",
        });
    },
};
