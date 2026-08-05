import { createContext, useState, useEffect } from 'react'

const STORAGE_KEY = '@steam-store:wishlist'

export const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
    // Inicializa o estado já lendo do localStorage, se existir algo salvo
    const [wishlist, setWishlist] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEY)
        return stored ? JSON.parse(stored) : []
    })

    // Toda vez que a wishlist mudar, salva de novo no localStorage
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist))
    }, [wishlist])

    function isInWishlist(gameId) {
        return wishlist.some((game) => game.id === gameId)
    }

    function toggleWishlist(game) {
        setWishlist((current) => {
            const alreadyExists = current.some((item) => item.id === game.id)

            if (alreadyExists) {
                return current.filter((item) => item.id !== game.id)
            }

            return [...current, game]
        })
    }

    return (
        <WishlistContext.Provider value={{ wishlist, isInWishlist, toggleWishlist }}>
            {children}
        </WishlistContext.Provider>
    )
}