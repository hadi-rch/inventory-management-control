import { Router } from "express";
import { getMeHandler, loginUserHandler, registerUserHandler } from "../controller/user.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post('/register', registerUserHandler);
router.post('/login', loginUserHandler);

router.get('/me', authMiddleware, getMeHandler);

export default router;
