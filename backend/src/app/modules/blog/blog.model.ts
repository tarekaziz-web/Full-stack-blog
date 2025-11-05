
import mongoose, { Schema } from "mongoose";

const blogSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
        },
        subTitle: {
            type: String,
            required: [true, "Sub Title is required"],
            trim: true,
        },
        details: {
            type: String,
            required: [true, "Details is required"],
            trim: true,
        },
        imageUrl: {
            type: String,
            required: [true, "Image URL is required"],
            trim: true,
        },
        category: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            required: [true, "Category URL is required"]
        },
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export const Blog = mongoose.model("Blog", blogSchema);