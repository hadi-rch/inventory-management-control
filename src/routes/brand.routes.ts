import { get } from "http";
import { getAllBrandsHandler, createBrandHandler } from "../controllers/brand.controller";
import { Router } from "express";

const router = Router();

router.get('/',getAllBrandsHandler);
router.post('/',createBrandHandler);

export default router;