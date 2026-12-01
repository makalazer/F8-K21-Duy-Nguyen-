import Express from "express";
import productRoute from "./product.route.js";
const router = Express.Router();

router.use("/products", productRoute);

export default router;
