import Express from "express";
import { productController } from "../controllers/product.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
    createProductSchema,
    productIdSchema,
    productQuerySchema,
} from "../validations/product.validation.js";

const router = Express.Router();
router.get(
    "/",
    validate(productQuerySchema, "query"),
    productController.findAll,
);
router.get("/:id", validate(productIdSchema, "params"), productController.find);
router.post(
    "/",
    validate(createProductSchema, "body"),
    productController.create,
);
router.patch(
    "/:id",
    validate(productIdSchema, "params"),
    productController.update,
);
router.delete(
    "/:id",
    validate(productIdSchema, "params"),
    productController.delete,
);
export default router;
