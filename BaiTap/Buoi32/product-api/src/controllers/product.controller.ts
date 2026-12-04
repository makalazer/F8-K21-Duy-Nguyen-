import { Request, Response } from "express";
import { productModel } from "../models/product.model.js";
import { createProductSchema } from "../validations/product.validation.js";

export const productController = {
    async findAll(req: Request, res: Response) {
        const query = req.query;
        const data = await productModel.findAll(query);
        return res.json({
            success: true,
            message: "Lấy danh sách sản phẩm thành công",
            data,
        });
    },
    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await productModel.find(+id);
        return res.json({
            success: true,
            message: "Lấy sản phẩm thành công",
            data,
        });
    },

    async create(req: Request, res: Response) {
        const data = await productModel.create(req.body);
        return res.status(201).json({
            success: true,
            message: "Tạo sản phẩm thành công",
            data,
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const updateData = req.body;
        const data = await productModel.update(updateData, +id);
        return res.json({
            success: true,
            message: "Cập nhật sản phẩm thành công",
            data,
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await productModel.delete(+id);
        return res.json({
            success: true,
            message: "Xóa sản phẩm thành công",
        });
    },
};
