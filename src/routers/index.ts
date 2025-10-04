import { createBrowserRouter } from "react-router";
import FrontLayout from "@/components/layout/FrontLayout";
import HomePage from "@/pages/home";

const router = createBrowserRouter([
    {
        path: "/",
        Component: FrontLayout,
        children: [
            {
                index: true,
                Component: HomePage
            }
        ]



    },
]);

export default router;