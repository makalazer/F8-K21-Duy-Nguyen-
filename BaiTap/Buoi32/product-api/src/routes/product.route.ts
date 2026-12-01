import Express from "express";
import { productController } from "../controller/product.controller.js";

const router = Express.Router();
router.get("/", productController.findAll);
router.get("/:id", productController.find);
router.post("/", productController.create);
router.patch("/", productController.update);
router.delete("/", productController.delete);
export default router;
