import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./ui/AppLayout";
import Home from "./ui/Home";
import Basket from "./features/basket/Basket";
import Catalog from "./features/catalog/Catalog";
import Loan from "./features/loan/Loan";
import NotFound from "./ui/NotFound";
import CreateLoan from "./features/loan/CreateLoan";
import ErrorPage from "./ui/ErrorPage";
import catalogLoader from "./features/catalog/CatalogLoader";
const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,

    children: [
      { path: "/", element: <Home /> },
      { path: "/basket", element: <Basket /> },
      {
        path: "/catalog",
        element: <Catalog />,
        loader: catalogLoader,
        errorElement: <ErrorPage />,
      },
      { path: "/loan/:id", element: <Loan /> },
      { path: "/checkout", element: <CreateLoan /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
