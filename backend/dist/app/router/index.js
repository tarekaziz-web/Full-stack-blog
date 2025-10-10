import { Router } from "express";
import { UserRouter } from "../modules/user/user.route.js";
import { AuthRoute } from "../modules/auth/auth.route.js";
const router = Router();
const routeList = [
    {
        path: "/user",
        route: UserRouter,
    },
    {
        path: "/auth",
        route: AuthRoute,
    }
];
routeList.forEach(route => {
    router.use(route.path, route.route);
});
export default router;
//# sourceMappingURL=index.js.map