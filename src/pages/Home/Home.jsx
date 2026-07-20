import { useQuery } from '@tanstack/react-query'
import { getFeaturedGames } from '../../lib/steamApi'
import { GameCard } from '../../components/GameCards/GameCard'

export function Home() {
    const { data, isLoading, isError } = useQuery({
        queryKey: ['featuredGames'],
        queryFn: getFeaturedGames,
    })

    if (isLoading) {
        return <p className="p-8 text-white">Carregando jogos...</p>
    }

    if (isError) {
        return <p className="p-8 text-red-400">Erro ao carregar jogos em destaque</p>
    }

    // Pega os jogos da categoria "specials"
    const games = data.specials.items

    const uniqueGames = games.filter(
        (game, index, array) => array.findIndex((g) => g.id === game.id) === index
    )

    return (
        <div className="min-h-full bg-[#14344B] pl-[180px] pr-[178px] pb-20">
            <h2 className="text-2xl text-white mb-4 pt-8 font-bold">Jogos em destaque</h2>
            <p className="text-0.875rem text-white mb-2;">Recomendações somente para você, baseados nos jogos que você ou seus amigos querem jogar.</p>

            <div className="flex flex-col gap-6 mt-[50px]">
                {uniqueGames.map((game) => (
                    <GameCard key={game.id} game={game} />
                ))}
            </div>
        </div>
    )
}