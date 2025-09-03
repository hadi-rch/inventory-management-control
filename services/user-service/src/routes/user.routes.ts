import { Router } from "express";
import { registerUserHandler } from "../controller/user.controller";

const router = Router();

router.post('/register', registerUserHandler);

export default router;
