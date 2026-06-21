import { createBrowserRouter } from "react-router";
import Apps from "../Components/Apps/Apps";
import HomePage from "../Components/HomePage/HomePage";
import InstalledApps from "../Components/installedApps/installedApps";
import NotFoundPage from "../Components/NotFoundPage/NotFoundPage";
import Root from "../Layout/Root";
import AppsDetails from "../Components/AppsDetails.jsx/AppsDetails";

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        Component: HomePage
      },
      {
        path: 'apps',
        Component: Apps
      },
      {
        path: 'apps/:id',
        Component:AppsDetails
      },
      {
        path: '/installedApps',
        Component: InstalledApps
      }
    ],
    errorElement: <NotFoundPage/>
  }
])