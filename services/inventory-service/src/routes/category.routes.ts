import { Router } from "express";
import { createCategoryHandler, getAllCategoriesHandler } from "../controllers/category.controller";

const router = Router();

router.get('/', getAllCategoriesHandler);

router.post('/', createCategoryHandler);

export default router;