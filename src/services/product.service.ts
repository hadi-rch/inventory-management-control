import { prisma } from "../lib/prisma";

export interface ProductData {
    name: string;
    sku: string;
    description?: string;
    categoryId: string;
    brandId: string;
}

export const getAllProducts = async (page: number, limit: number) => {

    const skip = (page - 1) * limit;

    const [products, totalProducts] = await prisma.$transaction([
        prisma.product.findMany({
            skip: skip,
            take: limit,
            include: {
                category: true,
                brand: true,
            },
        }),
        prisma.product.count(),
    ]);

    const totalPages = Math.ceil(totalProducts / limit);

    return {
        data: products,
        meta: {
            totalProducts,
            totalPages,
            currentPage: page,
            limit
        }
    }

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