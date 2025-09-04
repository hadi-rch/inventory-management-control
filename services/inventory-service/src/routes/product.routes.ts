// src/routes/product.routes.ts
import { Router } from 'express';
import {
    createProductHandler,
    getAllProductsHandler,
    getProductByIdHandler,
    updateProductHandler,
    deleteProductHandler,
    addStockHandler,
    removeStockHandler,
} from '../controllers/product.controller';

import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.get('/', getAllProductsHandler);
router.get('/:id', getProductByIdHandler);

router.post('/',authMiddleware, createProductHandler);
router.put('/:id',authMiddleware, updateProductHandler);
router.delete('/:id',authMiddleware, deleteProductHandler);
router.post('/:id/stock-in',authMiddleware, addStockHandler);
router.post('/:id/stock-out',authMiddleware, removeStockHandler);


export default router;