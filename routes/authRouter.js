import express from "express";
import { register, login, logout, current, updateSubscription } from "../controllers/authControllers.js";
import validateBody from "../helpers/validateBody.js";
import { authSchema, subscriptionSchema } from "../schemas/authSchemas.js";
import authenticate from "../middlewares/authenticate.js";

const authRouter = express.Router();

authRouter.post("/register", validateBody(authSchema), register);

authRouter.post("/login", validateBody(authSchema), login);

authRouter.post("/logout", authenticate, logout);

authRouter.get("/current", authenticate, current);

authRouter.patch("/subscription", authenticate, validateBody(subscriptionSchema), updateSubscription);

export default authRouter;
