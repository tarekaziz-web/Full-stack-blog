import catchAsync from "../../utils/catchAsync.js";
import httpStatus from 'http-status-codes';
import { BlogService } from "./blog.services.js";
import { Blog } from "./blog.model.js";
const create = catchAsync(async (req, res, next) => {
    const data = await BlogService.create(req);
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: " Blog added Successfully",
        data
    });
});
const blogs = catchAsync(async (req, res, next) => {
    const data = await Blog.find({}).populate('category');
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: " Blog added Successfully",
        data
    });
});
const update = catchAsync(async (req, res, next) => {
    const id = req.params.id;
    const data = await BlogService.update(req, id);
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: " Blog updated Successfully",
        data
    });
});
const singleBlog = catchAsync(async (req, res, next) => {
    const id = req.params.id;
    const data = await Blog.findById(id).populate("category");
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: " Blog retrieved Successfully",
        data
    });
});
export const BlogController = {
    create,
    update,
    singleBlog,
    blogs
};
//# sourceMappingURL=blog.controller.js.map