import { useQueries } from '@tanstack/react-query'
import { getGameDetails } from '../lib/steamApi'


export function useGamesWithDetails(games) {
  const results = useQueries({
    queries: games.map((game) => ({
      queryKey: ['gameDetails', game.id],
      queryFn: () => getGameDetails(game.id),
    })),
  })

  const isLoading = results.some((result) => result.isLoading)


  const gamesWithGenres = games.map((game, index) => ({
    ...game,
    genres: results[index].data?.genres || [],
  }))

  return { gamesWithGenres, isLoading }
}