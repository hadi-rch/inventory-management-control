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

const router = Router();

router.get('/', getAllProductsHandler);
router.post('/', createProductHandler);
router.get('/:id', getProductByIdHandler);
router.put('/:id', updateProductHandler);
router.delete('/:id', deleteProductHandler);

router.post('/:id/stock-in', addStockHandler);
router.post('/:id/stock-out', removeStockHandler);


export default router;