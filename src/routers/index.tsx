import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/loginPage";
import HomePage from "../pages/homePage";
import PublicRouter from "../components/routers/pulicRouter";
import { ProtectedRouter } from "../components/routers/protectedRouter";
import RootLayout from "../layout/index.layout";
import { APP_URL } from "../constants";
import ProfilePage from "../pages/Profile/profilePage";

export const ROOT_ROUTE = createBrowserRouter([
  {
    path: "/",
    element: <PublicRouter />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },
  {
    path: "/",
    element: <ProtectedRouter />,
    children: [
      {
        element: <RootLayout />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: APP_URL.USER_PROFILE,
            element:<ProfilePage/>
          },
          {
            path: APP_URL.LIST_HOME,
            element: <div>LIST_HOME</div>
          },
          {
            path: APP_URL.MEMBER,
            element: <div>MEMBER</div>
          },
          {
            path: APP_URL.TREE_FAMILY,
            element: <div>TREE_FAMILY</div>
          },
          {
            path: APP_URL.FINANCE,
            element: <div>FINANCE</div>
          },
          {
            path: APP_URL.TRANSACTION,
            element: <div>TRANSACTION</div>
          },
          {
            path: APP_URL.BILL,
            element: <div>BILL</div>
          },

        ],
      },
    ],
  },
]);
