import { createBrowserRouter } from "react-router";
import Navbar from "../Components/Navbar";
import Apps from "../Components/Apps";
import Installation from "../Components/Installation";
import Home from "../Components/Home";
import MainLayout from "../Components/MainLayout";
import TrendingApps from "../Components/TrendingApps";
import ErrorPage from "../Components/ErrorPage";
import Banner from "../Components/Banner";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        Component: TrendingApps,
        loader: () => fetch("/Apps.json"),
      },
      { path: "/apps", Component: Apps, loader: () => fetch("Apps.json") },
      { path: "/installation", Component: Installation },
    ],
  },
]);
export default router;
