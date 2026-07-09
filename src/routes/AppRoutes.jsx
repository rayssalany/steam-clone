import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from '../components/Layout/Layout'
import { Home } from '../pages/Home/Home'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
        ],
    },
])

export function AppRoutes() {
    return <RouterProvider router={router} />
}