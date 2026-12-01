import Express from "express";
import { userController } from "../controller/user.controller";

const router = Express.Router();

router.get("/", userController.findAll);
router.post("/", userController.create);

export default router;
