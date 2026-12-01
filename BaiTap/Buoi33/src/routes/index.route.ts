import Express from "express";
import userRouter from "./user.route";

const router = Express.Router();

router.use('/user',userRouter);

export default router;
