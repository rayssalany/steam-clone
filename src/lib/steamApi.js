import { api } from './axios'


export async function getFeaturedGames() {
  const response = await api.get('/api/featuredcategories', {
    params: {
      cc: 'BR',
      l: 'portuguese',
    },
  })
  return response.data
}

export async function searchGames(term) {
  const response = await api.get('/api/storesearch/', {
    params: {
      term,
      cc: 'BR',
      l: 'portuguese',
    },
  })
  return response.data
}


export async function getGameDetails(id) {
  const response = await api.get('/api/appdetails', {
    params: {
      appids: id, 
      cc: 'BR', 
      l: 'portuguese' },
  })

  const gameData = response.data[id]

  if (!gameData.success) {
    return null
  }

  return gameData.data
}