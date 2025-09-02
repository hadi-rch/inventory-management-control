import { prisma } from "../lib/prisma";

export interface ProductData {
    name: string;
    sku: string;
    description?: string;
    categoryId: string;
    brandId: string;
}

export const getAllProcusts = async () => {
    const products = await prisma.product.findMany({
        include: {
            category: true,
            brand: true,
        }
    })
    return products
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