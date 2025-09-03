import { prisma } from "../lib/prisma"

export interface CategoryData {
    name: string;
}

export const getAllCategories = async () => {
    const categories = await prisma.category.findMany();
    return categories;
}

export const createCategory = async (data: CategoryData) => {
    const category = await prisma.category.create({
        data: {
            name:data.name
        },
    });

    return category;
}