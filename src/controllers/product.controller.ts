import * as productService from '../services/product.service';
import { Request, Response } from 'express';

const validateProductData = (body: any): { error: string | null } => {
    const requiredFields = ['name', 'sku', 'categoryId', 'brandId'];
    for (const field of requiredFields) {
        if (!body[field]) {
            return { error: `Field '${field}' is required.` };
        }
    }

    if (typeof body.name !== 'string' || body.name.length < 3) {
        return { error: 'Field "name" must be a string with at least 3 characters.' };
    }

    if (typeof body.sku !== 'string' || body.sku.trim() === '') {
        return { error: 'Field "sku" must be a non-empty string.' };
    }

    if (typeof body.categoryId !== 'string') {
        return { error: 'Field "categoryId" must be a valid UUID string.' };
    }

    if (typeof body.brandId !== 'string') {
        return { error: 'Field "brandId" must be a valid UUID string.' };
    }

    return { error: null };
};

export const getAllProductsHandler = async (req: Request, res: Response) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;

        const search = req.query.search as string | undefined;
        const categoryId = req.query.categoryId as string | undefined;
        const brandId = req.query.brandId as string | undefined;


        if (page <= 0 || limit <= 0) {
            return res.status(400).json({ message: 'Page and limit must be positive integers.' });
        }

        const filters = { search, categoryId, brandId };


        const result = await productService.getAllProducts(page, limit, filters);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: "error get products", error })
    }
};

export const createProductHandler = async (req: Request, res: Response) => {
    try {
        const validationResult = validateProductData(req.body);
        if (validationResult.error) {
            return res.status(400).json({ message: validationResult.error });
        }

        const newProduct = await productService.createProduct(req.body);

        res.status(201).json(newProduct);
    } catch (error: any) {
        if (error.code === 'P2003' || error.code === 'P2025') {
            return res.status(404).json({
                message: 'Brand or Category not found for the provided ID.',
            });
        }
        res.status(500).json({ message: 'Error creating product', error });
    }
};

export const getProductByIdHandler = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error getting product', error });
    }
};

export const updateProductHandler = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const validationResult = validateProductData(req.body);
        if (validationResult.error) {
            return res.status(400).json({ message: validationResult.error });
        }

        const updatedProduct = await productService.updateProduct(id, req.body);
        res.status(200).json(updatedProduct);
    } catch (error: any) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(500).json({ message: 'Error updating product', error });
    }
};

export const deleteProductHandler = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await productService.deleteProduct(id);

        // 204 No Content adalah response standar untuk delete yang berhasil
        res.status(204).send();
    } catch (error: any) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(500).json({ message: 'Error deleting product', error });
    }
};

export const addStockHandler = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;

        if (typeof quantity !== 'number' || quantity <= 0) {
            return res.status(400).json({ message: 'Quantity must be a positive number.' });
        }

        const updatedProduct = await productService.addStock(id, quantity);
        res.status(200).json(updatedProduct);
    } catch (error: any) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(500).json({ message: 'Error adding stock', error });
    }
};

export const removeStockHandler = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;

        if (typeof quantity !== 'number' || quantity <= 0) {
            return res.status(400).json({ message: 'Quantity must be a positive number.' });
        }

        const updatedProduct = await productService.removeStock(id, quantity);
        res.status(200).json(updatedProduct);
    } catch (error: any) {
        // Menangkap error custon dari service
        if (error.message === 'Insufficient stock') {
            return res.status(400).json({ message: error.message });
        }
        if (error.message === 'Product not found' || error.code === 'P2025') {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(500).json({ message: 'Error removing stock', error });
    }
};