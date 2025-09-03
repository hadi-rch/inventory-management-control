import { Request, Response } from 'express';
import * as categoryService from '../services/category.service';

export const getAllCategoriesHandler = async (req: Request, res: Response) => {
    try{
        const categories = await categoryService.getAllCategories();
        res.status(200).json(categories);
    }catch (error){
        res.status(500).json({message: "error getting categories", error})
    }
}

export const createCategoryHandler = async (req: Request, res: Response) => {
    try{
        const {name} = req.body;
        if(!name){
            return res.status(400).json({message: "category name is required"})
        }

        const newCategory = await categoryService.createCategory({name})
        res.status(201).json(newCategory);
    }catch (error){
        res.status(500).json({message: "error crate category", error})
    }
}