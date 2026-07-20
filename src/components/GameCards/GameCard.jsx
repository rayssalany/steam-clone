export function GameCard({ game }) {
    const formattedPrice = (game.final_price / 100).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })

    return (
        <div className="w-full h-[325px] rounded-[5px] bg-[#0E141B] p-6 flex gap-6">

            {/* Imagem principal do jogo */}
            <img
                src={game.header_image}
                alt={game.name}
                className="w-[519.687px] h-[290px] object-cover rounded"
            />

            {/* Bloco de informações, ocupa o espaço restante */}
            <div className="flex flex-col justify-between flex-1">

                <h3
                    className="text-[#F3F3F3] text-[22px] font-bold"
                    style={{ fontFamily: 'Motiva Sans' }}
                >
                    {game.name}
                </h3>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {/* Badge de desconto — só aparece se tiver desconto */}
                        {game.discount_percent > 0 && (
                            <span
                                className="w-[74.838px] h-[39px] rounded-[3.162px] bg-[#A1CD44] flex items-center justify-center text-[#0E141B] text-[18.973px] font-bold"
                                style={{ fontFamily: 'Inter' }}
                            >
                                -{game.discount_percent}%
                            </span>
                        )}

                        <span className="text-[#F3F3F3] text-lg">{formattedPrice}</span>
                    </div>

                    <button className="inline-flex items-center justify-center gap-[10px] h-11 px-5 rounded bg-slate-700 text-white text-sm">
                        Visit Store Page
                    </button>
                </div>
            </div>
        </div>
    )
}