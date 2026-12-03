import Express from "express";
import { productController } from "../controller/product.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createProductSchema } from "../validations/product.validation.js";

const router = Express.Router();
router.get("/", productController.findAll);
router.get("/:id", productController.find);
router.post("/", validate(createProductSchema), productController.create);
router.patch("/:id", productController.update);
router.delete("/:id", productController.delete);
export default router;
