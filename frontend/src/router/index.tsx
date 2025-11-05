import AppLayout from "@/components/layout/AppLayout";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Post from "@/components/modules/blog/Post";
import Login from "@/pages/auth/Login";

import ResetPassword from "@/pages/auth/ResetPassword";
import SendOtp from "@/pages/auth/SendOtp";
import SignUp from "@/pages/auth/Signup";
import VerifyOtp from "@/pages/auth/VerifyOtp";
import CreateBlog from "@/pages/blog/CreateBlog";
import EditBlog from "@/pages/blog/EditBlog";
import AllCategory from "@/pages/category/AllCategory";
import CreateCategory from "@/pages/category/CreateCategory";
import EditCategory from "@/pages/category/EditCategory";
import Contact from "@/pages/contact/Contact";
import HomePage from "@/pages/home";
import { withAuth } from "@/utils/WithAuth";
import { createBrowserRouter } from "react-router";



const router = createBrowserRouter([
    {
        path: '/',
        Component: AppLayout,
        children: [
            {
                index: true,
                Component: HomePage
            },
            {
                path: "/post/:slug",
                Component: Post,
            },
            {
                path: "/contact",
                Component: Contact,
            },
            {
                path: "/login",
                Component: Login
            },

            {
                path: "/sign-up",
                Component: SignUp
            },
            {
                path: "/send-otp",
                Component: SendOtp
            },
            {
                path: "/verify-otp",
                Component: VerifyOtp
            },
            {
                path: "/reset-password",
                Component: ResetPassword
            }
        ],
    },
    {
        path: "me",
        Component: withAuth(DashboardLayout),
        children: [
            {
                path: "create-category",
                Component: CreateCategory
            },
            {
                path: "all-category",
                Component: AllCategory
            },
            {
                path: "edit-category/:id",
                Component: EditCategory
            },
            {
                path: "create-blog",
                Component: CreateBlog
            },
            {
                path: "all-blogs",
                Component: AllCategory
            },
            {
                path: "edit-blog/:id",
                Component: EditBlog
            }
        ]

    }
]);

export default router;