// src/routes/product.routes.ts
import { Router } from 'express';
import {
    createProductHandler,
    getAllProductsHandler,
    getProductByIdHandler,
    updateProductHandler,
    deleteProductHandler,
} from '../controllers/product.controller';

const router = Router();

router.get('/', getAllProductsHandler);
router.post('/', createProductHandler);
router.get('/:id', getProductByIdHandler);
router.put('/:id', updateProductHandler);
router.delete('/:id', deleteProductHandler);

export default router;