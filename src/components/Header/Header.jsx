import Search from '../../assets/Search.svg'
import Settings from '../../assets/Settings.svg'

export function Header() {
    const navItems = ['Home', 'Browse', 'Discover', 'Points Shop', 'Curators', 'Gift Cards', 'News']

    return (
        <header className="flex items-center justify-between bg-[#212B45] px-6 py-3">


            <nav className="flex items-center gap-2">
                {navItems.map((item, index) => (
                    <a
                        key={item}
                        href="#"
                        className={
                            index === 0
                                ? 'flex items-center justify-center gap-[7px] py-[13px] px-[29px] rounded-[3px] bg-[#4B619B] text-white text-sm'
                                : 'flex items-center px-3 py-1 text-sm text-slate-300 hover:text-white'
                        }
                    >
                        {item}
                    </a>
                ))}
            </nav>

            <div className="flex items-center gap-4">
                <input
                    type="text"
                    placeholder="Search..."
                    className="bg-slate-800 text-slate-300 text-sm px-3 py-1 rounded w-48 outline-none"
                />
                <a href="#" className="text-sm px-3 py-1 text-slate-300 hover:text-white">Wishlist</a>
                <a href="#" className="text-sm px-3 py-1 text-slate-300 hover:text-white">Cart</a>
            </div>
        </header >
    )
}