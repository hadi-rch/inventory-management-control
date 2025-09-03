import { Request, Response } from "express";
import * as brandService from "../services/brand.service";

export const getAllBrandsHandler = async (req: Request, res: Response) => {
    try {
        const brands = await brandService.getAllBrands();
        res.status(200).json(brands);
    } catch (error) {
        res.status(500).json({message: "error getting brands", error})
    }
}

export const createBrandHandler = async (req: Request, res:Response) => {
    try {
        const { name } = req.body;
        if(!name){
            return res.status(400).json({message: "brand name is required"})
        }
        const newBrand = await brandService.createBrand({name});
        res.status(201).json(newBrand);
    } catch (error) {
        res.status(500).json({message: "error create brand", error})
    }
}