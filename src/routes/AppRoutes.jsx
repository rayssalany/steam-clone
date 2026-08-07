import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from '../components/Layout/Layout'
import { Home } from '../pages/Home/Home'
import { GameDetails } from '../pages/GameDetails/GameDetails'
import { Cart } from '../pages/Cart/Cart'
import { Checkout } from '../pages/Checkout/Checkout'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Home /> },
            { path: 'game/:id', element: <GameDetails /> },
            { path: 'cart', element: <Cart /> },
            { path: 'checkout', element: <Checkout /> },
        ],
    },
])

export function AppRoutes() {
    return <RouterProvider router={router} />
}