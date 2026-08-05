import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useDebounce } from '../../hooks/useDebounce'
import { useGamesWithDetails } from '../../hooks/useGamesWithDetails'
import { getFeaturedGames, searchGames } from '../../lib/steamApi'
import { GameCard } from '../../components/GameCards/GameCard'
import { getGameDetails } from '../../lib/steamApi'


export function Home() {
    const [searchParams] = useSearchParams()
    const searchTerm = searchParams.get('q') || ''
    const debouncedTerm = useDebounce(searchTerm, 400)

    const {
        data: featuredData,
        isLoading: isFeaturedLoading,
        isError: isFeaturedError,
    } = useQuery({
        queryKey: ['featuredGames'],
        queryFn: getFeaturedGames,
        enabled: debouncedTerm.length === 0,
    })

    const {
        data: searchData,
        isLoading: isSearchLoading,
        isError: isSearchError,
    } = useQuery({
        queryKey: ['searchGames', debouncedTerm],
        queryFn: () => searchGames(debouncedTerm),
        enabled: debouncedTerm.length > 0,
    })

    let rawGames = []

    if (debouncedTerm && searchData?.items) {
        rawGames = searchData.items.map((item) => ({
            id: item.id,
            name: item.name,
            header_image: item.tiny_image,
            final_price: item.price?.final ?? 0,
            discount_percent:
                item.price?.initial && item.price?.final
                    ? Math.round(((item.price.initial - item.price.final) / item.price.initial) * 100)
                    : 0,
        }))
    } else if (!debouncedTerm && featuredData?.specials?.items) {
        const games = featuredData.specials.items
        rawGames = games.filter(
            (game, index, array) => array.findIndex((g) => g.id === game.id) === index
        )
    }

    const { gamesWithGenres, isLoading: isGenresLoading } = useGamesWithDetails(rawGames)

    if (debouncedTerm) {
        if (isSearchLoading) {
            return (
                <div className="flex-1 bg-[#14344B] pl-[180px] pr-[178px] pb-20">
                    <p className="p-8 text-white">Buscando...</p>
                </div>
            )
        }

        if (isSearchError) {
            return (
                <div className="flex-1 bg-[#14344B] pl-[180px] pr-[178px] pb-20">
                    <p className="p-8 text-red-400">Erro ao buscar jogos.</p>
                </div>
            )
        }

        return (
            <div className="flex-1 bg-[#14344B] pl-[180px] pr-[178px] pb-20">
                <h2 className="text-2xl text-white mb-4 pt-8 font-bold">
                    Resultados para "{debouncedTerm}"
                </h2>

                {isGenresLoading && (
                    <p className="text-slate-400 text-sm mb-4">Carregando informações dos jogos...</p>
                )}

                {gamesWithGenres.length === 0 ? (
                    <p className="text-white">Nenhum jogo encontrado.</p>
                ) : (
                    <div className="flex flex-col gap-6 mt-[50px]">
                        {gamesWithGenres.map((game) => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </div>
                )}
            </div>
        )
    }

    if (isFeaturedLoading) {
        return (
            <div className="flex-1 bg-[#14344B] pl-[180px] pr-[178px] pb-20">
                <p className="p-8 text-white">Carregando jogos...</p>

            </div>

        )
    }

    if (isFeaturedError) {
        return (
            <div className="flex-1 bg-[#14344B] pl-[180px] pr-[178px] pb-20">
                <p className="p-8 text-red-400">Erro ao carregar jogos em destaque</p>

            </div>
        )
    }

    return (
        <div className="flex-1 bg-[#14344B] pl-[180px] pr-[178px] pb-20">
            <h2 className="text-2xl text-white mb-4 pt-8 font-bold">Jogos em destaque</h2>
            <p className="text-0.875rem text-white mb-2;">
                Recomendações somente para você, baseados nos jogos que você ou seus amigos querem jogar.
            </p>

            {isGenresLoading && (
                <p className="text-slate-400 text-sm mb-4">Carregando informações dos jogos...</p>
            )}

            <div className="flex flex-col gap-6 mt-[50px]">
                {gamesWithGenres.map((game) => (
                    <GameCard key={game.id} game={game} />
                ))}
            </div>
        </div>
    )
}