import { prisma } from "../lib/prisma";

export interface BrandData{
    name: string;
}

export const getAllBrands = async () => {
    const brands = await prisma.brand.findMany();
    return brands;
}

export const createBrand = async (data: BrandData) => {
    const brand = await prisma.brand.create({
        data: {
            name: data.name,
        }
    });
    return brand;
}