import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import Search from '../../assets/Search.svg'
import Settings from '../../assets/Settings.svg'
import { useWishlist } from '../../hooks/useWishlist'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'

export function Header() {
    const navItems = ['Início', 'Navegar', 'Descobrir', 'Loja de pontos', 'Curadores', 'Cartões-Presente', 'Notícias']

    //fazendo uso do hook useSearchParams para capturar e atualizar o valor dos parâmetros
    //searchParams - captura o valor
    //setSearchParams - atualiza o valor
    const [searchParams, setSearchParams] = useSearchParams()
    const { wishlist } = useWishlist()
    const { cart } = useCart()
    const { register } = useForm({
        //adiciona um valor inicial ao campo se o parâmetro existir na rota quando a tela for carregada 
        //pela primeira vez
        defaultValues: { search: searchParams.get('q') || '' },
    })

    //função que captura o valor do campo search
    function handleSearchChange(event) {
        //capturando apenas o valor do campo
        const value = event.target.value
        //fazendo uso do hook useSearchParams para add um novo parâmetro na rota
        //usando setSearchParam
        setSearchParams((prev) => {
            //se o valor existir adiciona um novo parâmetro na rota com o valor digitado
            if (value) {
                prev.set('q', value)
                // se não existir ele deleta o parâmetro que foi adicionado 
            } else {
                prev.delete('q')
            }
            //por fim retorna o valor atualizado de prev
            return prev
        })
    }

    return (
        <header className="flex items-center justify-between bg-[#212B45] px-6 py-3">

            <nav className="flex items-center gap-2">
                {navItems.map((item, index) => (
                    <a
                        key={item}
                        href="#"
                        className={
                            index === 0
                                ? 'flex items-center justify-center gap-1.75 py-3.25 px-7.25 rounded-[3px] bg-[#4B619B] text-white text-sm'
                                : 'flex items-center px-3 py-1 text-sm text-slate-300 hover:text-white'
                        }
                    >
                        {item}
                    </a>
                ))}
            </nav>

            <div className="flex items-center gap-2">

                <div className="relative w-[507px] h-11">
                    <input
                        type="text"
                        placeholder="Buscar..."
                        {...register('search', { onChange: handleSearchChange })}
                        className="w-full h-full bg-slate-800 text-slate-300 text-sm pl-3 pr-10 rounded outline-none"
                    />

                    <img
                        src={Search}
                        alt="Buscar"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4"
                    />
                </div>

                <a href="#" className="text-sm px-3 py-1 text-slate-300 hover:text-white flex items-center gap-1">
                    Lista de desejo
                    {wishlist.length > 0 && (
                        <span className="bg-[#4B619B] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                            {wishlist.length}
                        </span>
                    )}
                </a>
                <Link to="/cart" className="text-sm px-3 py-1 text-slate-300 hover:text-white flex items-center gap-1">
                    Carrinho
                    {cart.length > 0 && (
                        <span className="bg-[#4B619B] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                            {cart.length}
                        </span>
                    )}
                </Link>

                <img src={Settings} alt="Configurações" className="w-5 h-5" />
            </div>
        </header>
    )
}