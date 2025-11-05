import type { Request } from "express";
export declare const BlogService: {
    create: (req: Request) => Promise<import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        title: string;
        subTitle: string;
        details: string;
        imageUrl: string;
        category: import("mongoose").Types.ObjectId;
    }, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        title: string;
        subTitle: string;
        details: string;
        imageUrl: string;
        category: import("mongoose").Types.ObjectId;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    update: (req: Request, id: string) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        title: string;
        subTitle: string;
        details: string;
        imageUrl: string;
        category: import("mongoose").Types.ObjectId;
    }, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        title: string;
        subTitle: string;
        details: string;
        imageUrl: string;
        category: import("mongoose").Types.ObjectId;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
};
//# sourceMappingURL=blog.services.d.ts.map