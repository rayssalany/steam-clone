import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from '../components/Layout/Layout'
import { Home } from '../pages/Home/Home'
import { GameDetails } from '../pages/GameDetails/GameDetails'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Home /> },
            { path: 'game/:id', element: <GameDetails /> },
        ],
    },
])

export function AppRoutes() {
    return <RouterProvider router={router} />
}