import { prisma } from "../lib/prisma";
import { Prisma } from "@prisma/client";

export interface ProductData {
    name: string;
    sku: string;
    description?: string;
    categoryId: string;
    brandId: string;
}

export interface ProductFilter {
    search?: string,
    categoryId?: string,
    brandId?: string,
}

export const getAllProducts = async (page: number, limit: number, filters: ProductFilter) => {

    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {};

    if (filters.search) {
        where.name = {
            contains: filters.search,
            mode: 'insensitive',
        };
    }

    if (filters.categoryId) {
        where.categoryId = filters.categoryId;
    }

    if (filters.brandId) {
        where.brandId = filters.brandId;
    }

    const [products, totalProducts] = await prisma.$transaction([
        prisma.product.findMany({
            skip: skip,
            take: limit,
            where,
            include: {
                category: true,
                brand: true,
            },
        }),
        prisma.product.count({
            where
        }),
    ]);

    const totalPages = Math.ceil(totalProducts / limit);

    return {
        data: products,
        meta: {
            totalProducts,
            totalPages,
            currentPage: page,
            limit,
        },
    };
};

export const createProduct = async (data: ProductData) => {
    const product = await prisma.product.create({
        data: {
            name: data.name,
            sku: data.sku,
            description: data.description,
            categoryId: data.categoryId,
            brandId: data.brandId,
        }
    })
    return product;
};

export const getProductById = async (id: string) => {
    const product = await prisma.product.findUnique({
        where: { id },
        include: {
            category: true,
            brand: true,
        },
    });
    return product;
};

export const updateProduct = async (id: string, data: ProductData) => {
    const product = await prisma.product.update({
        where: { id },
        data: {
            name: data.name,
            sku: data.sku,
            description: data.description,
            categoryId: data.categoryId,
            brandId: data.brandId,
        },
    });
    return product;
};

export const deleteProduct = async (id: string) => {
    await prisma.product.delete({
        where: { id },
    });
};

export const addStock = async (id: string, quantity: number) => {
    return await prisma.product.update({
        where: { id },
        data: {
            stock: {
                increment: quantity,
            },
        },
    });
};

export const removeStock = async (id: string, quantity: number) => {
    const updatedProduct = await prisma.$transaction(async (tx) => {
        const product = await tx.product.findUnique({
            where: { id },
        });

        if (!product) {
            throw new Error('Product not found');
        }

        if (product.stock < quantity) {
            throw new Error('Insufficient stock');
        }

        const updated = await tx.product.update({
            where: { id: product.id },
            data: {
                stock: {
                    decrement: quantity,
                },
            },
        });

        return updated;
    });

    return updatedProduct;
};