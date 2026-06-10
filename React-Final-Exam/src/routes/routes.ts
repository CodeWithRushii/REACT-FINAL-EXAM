import { createBrowserRouter } from "react-router";
import App from "../App";
import dashboard from "../pages/dashboard";
import detail from "../pages/detail";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                index: true,
                Component: dashboard,
            },
            {
                path: ":id",
                Component: detail,
            },
        ],
    },
]);