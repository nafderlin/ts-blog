import express from "express";
import path from "path";
import blogRouter from "./routes/blog";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.static(path.join(process.cwd(), "public")));
app.use("/", blogRouter);

app.listen(PORT, () => {
  console.log(`Running at http://localhost:${PORT}`);
});

export default app;
