import { Router } from "express";
import { getAllUsersHandler, getMeHandler, loginUserHandler, registerUserHandler } from "../controller/user.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";
import { Role } from "@prisma/client";

const router = Router();

router.post('/register', registerUserHandler);
router.post('/login', loginUserHandler);

router.get('/me', authMiddleware, getMeHandler);

router.get('/', authMiddleware, authorize([Role.ADMIN]), getAllUsersHandler);


export default router;
