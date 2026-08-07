import { createContext, useState, useEffect } from 'react'

const STORAGE_KEY = '@steam-store:cart'

export const CartContext = createContext(null)

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEY)
        return stored ? JSON.parse(stored) : []
    })

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    }, [cart])

    function isInCart(gameId) {
        return cart.some((game) => game.id === gameId)
    }

    function addToCart(game) {
        setCart((current) => {
            const alreadyExists = current.some((item) => item.id === game.id)
            if (alreadyExists) return current
            return [...current, game]
        })
    }

    function removeFromCart(gameId) {
        setCart((current) => current.filter((item) => item.id !== gameId))
    }

    function clearCart() {
        setCart([])
    }

    const totalInCents = cart.reduce((total, game) => total + (game.final_price || 0), 0)

    return (
        <CartContext.Provider value={{ cart, isInCart, addToCart, removeFromCart, clearCart, totalInCents }}>
            {children}
        </CartContext.Provider>
    )
}