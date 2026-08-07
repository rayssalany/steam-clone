import { Trash2 } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { Link } from 'react-router-dom'

export function Cart() {
    const { cart, removeFromCart, totalInCents, clearCart } = useCart()

    const formattedTotal = (totalInCents / 100).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })

    if (cart.length === 0) {
        return (
            <div className="flex-1 bg-gradient-to-b from-[rgba(14,20,27,1)] to-[rgba(32,43,59,1)] px-4 py-8 text-white">
                <div className="w-full lg:max-w-[1567px] mx-auto">
                    <h1 className="text-2xl font-bold mb-6">Seu carrinho</h1>
                    <p className="text-slate-400">Seu carrinho está vazio.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="flex-1 bg-gradient-to-b from-[rgba(14,20,27,1)] to-[rgba(32,43,59,1)] px-4 py-8 text-white">
            <div className="w-full lg:max-w-[1567px] mx-auto">

                <h1 className="text-2xl font-bold mb-6">Seu carrinho de compras</h1>

                <div className="flex flex-col gap-3 mb-3">
                    {cart.map((game) => {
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

                        return (
                            <div key={game.id} className="flex items-center justify-between bg-[#0E141B] rounded p-4">
                                <div className="flex items-center gap-4">
                                    <img src={game.header_image} alt={game.name} className="w-24 h-14 object-cover rounded" />
                                    <p className="font-semibold">{game.name}</p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col items-end">
                                        {formattedOriginalPrice && (
                                            <span className="text-slate-500 text-xs line-through">
                                                {formattedOriginalPrice}
                                            </span>
                                        )}
                                        <span className="text-green-400 font-semibold">{formattedPrice}</span>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(game.id)}
                                        className="bg-slate-800 hover:bg-slate-700 p-2 rounded cursor-pointer"
                                        aria-label="Remover do carrinho"
                                    >
                                        <Trash2 size={18} className="text-slate-400" />
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="flex items-center justify-between bg-[#0E141B] rounded p-4 mb-6">
                    <p className="font-bold">Total estimado</p>

                    <div className="flex items-center gap-4">
                        <span className="text-lg font-bold">{formattedTotal}</span>

                        <button
                            onClick={clearCart}
                            className="bg-red-900/40 hover:bg-red-900/60 p-2 rounded cursor-pointer"
                            aria-label="Esvaziar carrinho"
                        >
                            <Trash2 size={18} className="text-red-400" />
                        </button>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-3">
                    <button className="px-5 py-3 rounded bg-slate-800 text-slate-300 text-sm cursor-pointer">
                        Continuar comprando
                    </button>

                    <div className="flex items-center gap-3">
                        <button className="px-5 py-3 rounded bg-[#4B619B] text-white text-sm cursor-pointer">
                            Comprar como presente
                        </button>
                        <Link to="/checkout" className="px-5 py-3 rounded bg-[#4B619B] text-white text-sm cursor-pointer text-center">
                            Comprar para mim
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}