import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './modal/Layout'
import HomePage from '../../pages/home/ui/HomePage'
import PageFavorite from '../../pages/favorite/ui/PageFavorite'
import PageCart from '../../pages/cart/ui/PageCart'



const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,

        children: [
            {index: true, element: <HomePage />},
            { path: "cart", element: <PageCart /> },
            { path: "favorite", element: <PageFavorite /> },


        ],

    }
])

function MyApp() {
    return <RouterProvider router={myRouter} />
}

export default MyApp


