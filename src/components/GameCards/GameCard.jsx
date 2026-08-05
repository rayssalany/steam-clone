import { Link } from 'react-router-dom'
import { useWishlist } from '../../hooks/useWishlist'

export function GameCard({ game }) {
    const { isInWishlist, toggleWishlist } = useWishlist()
    const inWishlist = isInWishlist(game.id)

    const formattedPrice = (game.final_price / 100).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })

    const formattedOriginalPrice = game.original_price
        ? (game.original_price / 100).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        })
        : null

    const genres = game.genres || []

    return (
        <div className="w-full lg:h-[325px] rounded-[5px] bg-[#0E141B] p-4 md:p-6 flex flex-col lg:flex-row gap-4 lg:gap-6">

            <img
                src={game.header_image}
                alt={game.name}
                className="w-full lg:w-[519.687px] h-[180px] md:h-[240px] lg:h-[290px] object-cover rounded"
            />

            <div className="flex flex-col justify-between flex-1 gap-4 lg:gap-0">

                <div className="flex flex-col md:flex-row items-start justify-between gap-3">
                    <div>
                        <h3 className="text-[#F3F3F3] text-lg md:text-[22px] font-bold" style={{ fontFamily: 'Motiva Sans' }}>
                            {game.name}
                        </h3>

                        <div className="flex flex-wrap gap-2 mt-2">
                            {genres.map((genre) => (
                                <span key={genre.id} className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded">
                                    {genre.description}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 md:gap-[10px]">
                        <button className="inline-flex h-10 md:h-11 py-2 px-3 md:py-[17px] md:px-5 justify-center items-center gap-[10px] rounded-[3px] border border-[#1E2329] text-white text-xs md:text-sm whitespace-nowrap cursor-pointer">
                            Ignorar
                        </button>
                        <button
                            onClick={() => toggleWishlist(game)}
                            className={`inline-flex h-10 md:h-11 py-2 px-3 md:py-[17px] md:px-5 justify-center items-center gap-[10px] rounded-[3px] text-white text-xs md:text-sm whitespace-nowrap cursor-pointer ${inWishlist ? 'bg-[#4B619B]' : 'bg-[#1E2329]'
                                }`}
                        >
                            {inWishlist ? 'Na lista de desejos' : 'Lista de desejo'}
                        </button>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 md:gap-4">
                    {game.discount_percent > 0 && (
                        <span
                            className="w-[74.838px] h-[39px] rounded-[3.162px] bg-[#A1CD44] flex items-center justify-center text-[#0E141B] text-[18.973px] font-bold"
                            style={{ fontFamily: 'Inter' }}
                        >
                            -{game.discount_percent}%
                        </span>
                    )}

                    <div className="flex flex-col items-end">
                        {game.discount_percent > 0 && formattedOriginalPrice && (
                            <span className="text-slate-500 text-xs line-through">
                                {formattedOriginalPrice}
                            </span>
                        )}
                        <span className="text-[#F3F3F3] text-base md:text-lg">{formattedPrice}</span>
                    </div>

                    <Link
                        to={`/game/${game.id}`}
                        className="inline-flex items-center justify-center gap-[10px] h-10 md:h-11 px-4 md:px-5 rounded bg-slate-700 text-white text-xs md:text-sm"
                    >
                        Visite a página da loja
                    </Link>
                </div>
            </div>
        </div>
    )
}