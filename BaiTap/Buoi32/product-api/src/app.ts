// src/app.js
import express from "express";
import routes from "./routes/index.route.js";
// import notFound from "./middlewares/notFound.js";
// import errorHandler from "./middlewares/errorHandler.js";

const app = express();
app.use(express.json());
app.use("/api", routes);

// app.use(notFound); // sau tất cả routes
// app.use(errorHandler); // luôn đặt cuối cùng

export default app;
