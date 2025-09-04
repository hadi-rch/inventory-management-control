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
import { authorize } from '../middleware/authorize.middleware';

const router = Router();

router.get('/', getAllProductsHandler);
router.get('/:id', getProductByIdHandler);

router.post('/',authMiddleware, authorize(['ADMIN']), createProductHandler);
router.put('/:id',authMiddleware, authorize(['ADMIN']), updateProductHandler);
router.delete('/:id',authMiddleware, authorize(['ADMIN']), deleteProductHandler);
router.post('/:id/stock-in',authMiddleware, authorize(['ADMIN']), addStockHandler);
router.post('/:id/stock-out',authMiddleware, authorize(['ADMIN']), removeStockHandler);


export default router;