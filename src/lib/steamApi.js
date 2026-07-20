import { api } from './axios'

export async function getFeaturedGames() {
    const response = await api.get('/api/featuredcategories')
    return response.data
}