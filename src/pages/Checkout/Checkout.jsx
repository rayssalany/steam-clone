import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { checkoutSchema } from '../../utils/checkoutSchema'
import { useCart } from '../../hooks/useCart'

export function Checkout() {
    const { cart, clearCart, totalInCents } = useCart()
    const [isSuccess, setIsSuccess] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(checkoutSchema),
    })

    function onSubmit() {
        // Simulação — não envia dados a lugar nenhum de verdade
        clearCart()
        setIsSuccess(true)
    }

    const formattedTotal = (totalInCents / 100).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })

    if (isSuccess) {
        return (
            <div className="flex-1 bg-gradient-to-b from-[rgba(14,20,27,1)] to-[rgba(32,43,59,1)] px-4 py-8 text-white">
                <div className="w-full lg:max-w-[1567px] mx-auto text-center py-20">
                    <h1 className="text-2xl font-bold mb-3">Compra simulada com sucesso!</h1>
                    <p className="text-slate-400">Este é um checkout fictício — nenhum dado real foi enviado.</p>
                </div>
            </div>
        )
    }

    if (cart.length === 0) {
        return (
            <div className="flex-1 bg-gradient-to-b from-[rgba(14,20,27,1)] to-[rgba(32,43,59,1)] px-4 py-8 text-white">
                <div className="w-full lg:max-w-[1567px] mx-auto">
                    <p className="text-slate-400">Seu carrinho está vazio.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="flex-1 bg-gradient-to-b from-[rgba(14,20,27,1)] to-[rgba(32,43,59,1)] px-4 py-8 text-white">
            <div className="w-full lg:max-w-[1567px] mx-auto">

                <h1 className="text-2xl font-bold mb-6">Finalizar compra</h1>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 max-w-md">

                    <div>
                        <label className="text-sm text-slate-400 mb-1 block">Nome completo</label>
                        <input
                            {...register('name')}
                            className="w-full bg-slate-800 text-white text-sm px-3 py-2 rounded outline-none"
                        />
                        {errors.name && (
                            <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="text-sm text-slate-400 mb-1 block">E-mail</label>
                        <input
                            {...register('email')}
                            className="w-full bg-slate-800 text-white text-sm px-3 py-2 rounded outline-none"
                        />
                        {errors.email && (
                            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="text-sm text-slate-400 mb-1 block">Número do cartão (fictício)</label>
                        <input
                            {...register('cardNumber')}
                            placeholder="0000 0000 0000 0000"
                            className="w-full bg-slate-800 text-white text-sm px-3 py-2 rounded outline-none"
                        />
                        {errors.cardNumber && (
                            <p className="text-red-400 text-xs mt-1">{errors.cardNumber.message}</p>
                        )}
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="text-sm text-slate-400 mb-1 block">Validade</label>
                            <input
                                {...register('cardExpiry')}
                                placeholder="MM/AA"
                                className="w-full bg-slate-800 text-white text-sm px-3 py-2 rounded outline-none"
                            />
                            {errors.cardExpiry && (
                                <p className="text-red-400 text-xs mt-1">{errors.cardExpiry.message}</p>
                            )}
                        </div>

                        <div className="flex-1">
                            <label className="text-sm text-slate-400 mb-1 block">CVV</label>
                            <input
                                {...register('cardCvv')}
                                placeholder="123"
                                className="w-full bg-slate-800 text-white text-sm px-3 py-2 rounded outline-none"
                            />
                            {errors.cardCvv && (
                                <p className="text-red-400 text-xs mt-1">{errors.cardCvv.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="bg-[#0E141B] rounded p-4 flex justify-between items-center mt-4">
                        <span className="text-slate-400">Total</span>
                        <span className="text-lg font-bold">{formattedTotal}</span>
                    </div>

                    <button
                        type="submit"
                        className="bg-[#4B619B] text-white text-sm px-5 py-3 rounded cursor-pointer mt-2"
                    >
                        Finalizar compra (simulação)
                    </button>
                </form>
            </div>
        </div>
    )
}