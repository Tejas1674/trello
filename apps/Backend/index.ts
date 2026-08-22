import "dotenv/config";
import express from "express";
import authenticationRouter from "./routes/authentication";
import boardRouter from "./routes/board";
import commentRouter from "./routes/comment";
import issueRouter from "./routes/issue";
import orgmemberRouter from "./routes/orgmember";
import organizationRouter from "./routes/organization";
import sectionRouter from "./routes/section";
import cors from "cors";
const app = express();
const PORT = Number(process.env.PORT ?? 3000);
app.use(cors())
app.use(express.json());

app.use("/api/v1/auth", authenticationRouter);
app.use(boardRouter);
app.use(commentRouter);
app.use(issueRouter);
app.use(orgmemberRouter);
app.use(organizationRouter);
app.use(sectionRouter);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
