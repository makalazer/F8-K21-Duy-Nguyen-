import express from "express";
import indexRouter from "./routes/index.route";
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded());
app.use("/api", indexRouter);

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`);
});
