import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getGameDetails } from '../../../lib/steamApi'

export function GameDetails() {
    //Pega o :id da URL
    const { id } = useParams()

    const { data: game, isLoading, isError } = useQuery({
        queryKey: ['gameDetails', id],
        queryFn: () => getGameDetails(id),
    })

    if (isLoading) {
        return <p className="p-8 text-white">Carregando...</p>
    }

    if (isError) {
        return <p className="p-8 text-red-400">Erro ao carregar detalhes do jogo.</p>
    }

    if (!game) {
        return <p className="p-8 text-white">Jogo não encontrado.</p>
    }

    const price = game.price_overview

    const formattedFinalPrice = price
        ? (price.final / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
        : null

    return (
        <div className="flex-1 bg-[#14344B] px-4 md:px-10 lg:px-[180px] lg:pr-[178px] py-8 text-white">

            {/* Imagem principal */}
            <img
                src={game.header_image}
                alt={game.name}
                className="w-full rounded mb-6"
            />

            {/* Galeria de screenshots */}
            <div className="flex gap-3 overflow-x-auto mb-8">
                {game.screenshots?.map((shot) => (
                    <img
                        key={shot.id}
                        src={shot.path_thumbnail}
                        alt={`Screenshot de ${game.name}`}
                        className="h-24 rounded object-cover shrink-0"
                    />
                ))}
            </div>

            {/* Nome + gêneros + data de lançamento + plataformas */}
            <h1 className="text-3xl font-bold mb-2">{game.name}</h1>

            <div className="flex flex-wrap gap-2 mb-2">
                {game.genres?.map((genre) => (
                    <span key={genre.id} className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded">
                        {genre.description}
                    </span>
                ))}
            </div>

            <p className="text-slate-400 text-sm mb-6">
                Lançamento: {game.release_date?.date || 'A definir'}
            </p>

            {/* Preço */}
            <div className="flex items-center gap-3 mb-8">
                {price?.discount_percent > 0 && (
                    <span className="bg-[#A1CD44] text-[#0E141B] text-sm font-bold px-3 py-1 rounded">
                        -{price.discount_percent}%
                    </span>
                )}
                {formattedInitialPrice && (
                    <span className="text-slate-500 text-sm line-through">{formattedInitialPrice}</span>
                )}
                {formattedFinalPrice && (
                    <span className="text-lg font-bold">{formattedFinalPrice}</span>
                )}
            </div>

            {/* Descrição */}
            <h2 className="text-xl font-bold mb-3">Sobre o jogo</h2>
            <div
                className="text-slate-300 text-sm leading-relaxed [&_a]:text-blue-400"
                dangerouslySetInnerHTML={{ __html: game.detailed_description }}
            />
        </div>
    )
}

