import catchAsync from "../../utils/catchAsync.js"
import type { NextFunction, Request, Response } from "express";
import httpStatus from 'http-status-codes';
import { CategoryService } from "./category.services.js";
import { Category } from "./category.model.js";



const create = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const data = await CategoryService.create(req);

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: " Category Created Successfully",
        data
    })
})


const update = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const data = await CategoryService.update(req, (req.params.id as string));

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: " Category updated Successfully",
        data
    })
})

const delete_cat = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const data = await Category.findByIdAndDelete(req.params.id);

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: " Category removed Successfully",
        data
    })
})


const allCategories = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const data = await Category.find({});

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: " Category retrieved Successfully",
        data
    })
})

const viewCategory = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.id

    const data = await Category.findById(id);

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: " Data retrieved successfully",
        data
    })
})



export const CategoryController = {
    create,
    allCategories,
    viewCategory,
    update,
    delete_cat
}