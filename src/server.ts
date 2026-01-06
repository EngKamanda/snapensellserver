import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import corsOptions from "./config/corsOptions.js";
import connectDB from "./config/connectDB.js";
import { configDotenv } from "dotenv";
import signupRouter from "./routers/signup.js";
import authRouter from "./routers/auth.js";
import photographersRouter from "./routers/photographers.js";
import clientsRouter from "./routers/clients.js";
import projectsRouter from "./routers/projects.js";
import stripeRouter from "./routers/stripe.js";
import paymentRouter from "./routers/payments.js";
import verifyJWT from "./middlewares/verifyJWT.js";
import refreshToken from "./controllers/refresh.js";
import morgan from "morgan";
import { forgotPassword, resetPassword } from "./controllers/forgotpassword.js";

const app = express();
const PORT = process.env.PORT || 5000

configDotenv();
connectDB();
app.use(cookieParser());
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"))

app.use("/signup", signupRouter);
app.use("/auth", authRouter);
app.get("/refresh", refreshToken);
app.post("/resetpassword", resetPassword);
app.post("/forgotpassword", forgotPassword);

app.use(verifyJWT);


app.use("/photographers", photographersRouter);
app.use("/clients", clientsRouter);
app.use("/projects", projectsRouter);
app.use("/stripe", stripeRouter);
app.use("/payments", paymentRouter);


app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});