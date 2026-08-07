import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { User, Users, Star, Gamepad2, CreditCard, Cloud, Sparkles } from 'lucide-react'
import { getGameDetails } from '../../lib/steamApi'
import { useWishlist } from '../../hooks/useWishlist'
import { useCart } from '../../hooks/useCart'



const featureIcons = {
    2: User,        // Um jogador
    1: Users,       // Multijogador
    9: Users,       // Co-op
    38: Users,      // PvP online
    22: Star,       // Conquistas Steam
    28: Gamepad2,   // Compatibilidade total com comando
    18: Gamepad2,   // Suporte a comando parcial
    29: CreditCard, // Cartas colecionáveis Steam
    23: Cloud,      // Steam Cloud
}

// Extrai só a parte do preço dentro de option_text
// (ex: "Nome - <span class='discount_original_price'>R$ 199,99</span> R$ 139,99")
function getPackagePriceHtml(sub) {
    const parts = sub.option_text?.split(' - ')
    return parts?.[1] || null
}

export function GameDetails() {
    const { id } = useParams()
    const [activeTab, setActiveTab] = useState('windows')
    const [activeScreenshot, setActiveScreenshot] = useState(0)
    const { isInWishlist, toggleWishlist } = useWishlist()
    const { addToCart } = useCart()

    const { data: game, isLoading, isError } = useQuery({
        queryKey: ['gameDetails', id],
        queryFn: () => getGameDetails(id),
    })

    if (isLoading) return <p className="p-8 text-white">Carregando...</p>
    if (isError) return <p className="p-8 text-red-400">Erro ao carregar os detalhes do jogo.</p>
    if (!game) return <p className="p-8 text-white">Jogo não encontrado.</p>

    const price = game.price_overview

    const formattedFinalPrice = price
        ? (price.final / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
        : null

    const formattedInitialPrice = price && price.discount_percent > 0
        ? (price.initial / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
        : null

    const screenshots = game.screenshots || []

    function goToPreviousScreenshot() {
        setActiveScreenshot((current) => (current === 0 ? screenshots.length - 1 : current - 1))
    }

    function goToNextScreenshot() {
        setActiveScreenshot((current) => (current === screenshots.length - 1 ? 0 : current + 1))
    }

    return (
        <div className="flex-1 bg-gradient-to-b from-[rgba(14,20,27,1)] to-[rgba(32,43,59,1)] px-4 py-8 text-white">

            <div className="w-full lg:max-w-[1567px] mx-auto">

                {/* Frame 1: barra do título */}
                <div className="w-full bg-[#0E141B] rounded-[5px] p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                    <h1 className="text-2xl font-bold">{game.name}</h1>

                    <div className="flex flex-wrap items-center gap-2">
                        <button className="inline-flex items-center justify-center h-[53px] py-[17px] px-5 gap-[10px] rounded-[3px] border border-[rgba(118,128,140,0.2)] bg-transparent text-slate-300 text-sm cursor-pointer">
                            Ignorar
                        </button>
                        <button className="inline-flex items-center justify-center h-[53px] py-[17px] px-5 gap-[10px] rounded-[3px] border border-[rgba(118,128,140,0.2)] bg-transparent text-slate-300 text-sm cursor-pointer">
                            Seguir
                        </button>
                        <button
                            onClick={() => toggleWishlist(game)}
                            className={`inline-flex items-center justify-center h-[53px] py-[17px] px-5 gap-[10px] rounded-[3px] text-white text-sm cursor-pointer ${isInWishlist(game.id) ? 'bg-[#66C0F4]' : 'bg-[#1E2329]'
                                }`}
                        >
                            {isInWishlist(game.id) ? 'Na lista de desejos' : 'Lista de desejos'}
                        </button>
                        <button className="inline-flex items-center justify-center h-[53px] py-[17px] px-5 gap-[10px] rounded-[3px] bg-[#1E2329] text-white text-sm cursor-pointer">
                            Ver todas as DLCs
                        </button>
                        <button className="inline-flex items-center justify-center h-[53px] py-[17px] px-5 gap-[10px] rounded-[3px] bg-[#1E2329] text-white text-sm cursor-pointer">
                            Central da Comunidade
                        </button>
                    </div>
                </div>

                {/* Frame 2: carrossel + sidebar */}
                <div className="w-full p-[25px] rounded-[5px] bg-[#1E2329] flex flex-col lg:flex-row justify-between items-start gap-6 mb-6">

                    <div className="flex-1 min-w-0">

                        <div className="mb-3 flex justify-center lg:justify-start lg:pl-4">
                            {screenshots.length > 0 && (
                                <img
                                    src={screenshots[activeScreenshot].path_full}
                                    alt={`Captura de tela de ${game.name}`}
                                    className="w-full lg:w-[1078px] h-[350px] lg:h-[485px] object-cover rounded"
                                />
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            {screenshots.length > 1 && (
                                <button onClick={goToPreviousScreenshot} className="text-slate-400 hover:text-white shrink-0 text-4xl leading-none px-2 cursor-pointer">
                                    ‹
                                </button>
                            )}

                            <div className="flex gap-2 overflow-x-auto flex-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                                {screenshots.map((shot, index) => (
                                    <img
                                        key={shot.id}
                                        src={shot.path_thumbnail}
                                        alt={`Miniatura ${index + 1}`}
                                        onClick={() => setActiveScreenshot(index)}
                                        className={`w-[229.956px] h-[111px] object-cover rounded cursor-pointer shrink-0 ${index === activeScreenshot ? 'ring-2 ring-[#4B619B]' : ''
                                            }`}
                                    />
                                ))}
                            </div>

                            {screenshots.length > 1 && (
                                <button onClick={goToNextScreenshot} className="text-slate-400 hover:text-white shrink-0 text-4xl leading-none px-2 cursor-pointer">
                                    ›
                                </button>
                            )}
                        </div>

                        {screenshots.length > 1 && (
                            <div className="flex justify-center gap-2 mt-3">
                                {screenshots.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveScreenshot(index)}
                                        className={`w-2 h-2 rounded-full cursor-pointer ${index === activeScreenshot ? 'bg-[#4B619B]' : 'bg-slate-600'
                                            }`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="w-full lg:w-[320px] shrink-0">
                        <img src={game.capsule_imagev5 || game.header_image} alt={game.name} className="w-full rounded mb-4" />

                        <p className="text-sm text-slate-300 mb-4">{game.short_description}</p>

                        {game.recommendations?.total && (
                            <div className="mb-4">
                                <p className="text-xs text-slate-500 mb-1">Avaliações</p>
                                <p className="text-blue-400 text-sm">{game.recommendations.total.toLocaleString('pt-BR')} avaliações</p>
                            </div>
                        )}

                        <div className="mb-4">
                            <p className="text-xs text-slate-500">Data de lançamento</p>
                            <p className="text-sm">{game.release_date?.date || 'A definir'}</p>
                        </div>

                        {game.developers?.length > 0 && (
                            <div className="mb-4">
                                <p className="text-xs text-slate-500">Desenvolvedora</p>
                                <p className="text-sm text-blue-400">{game.developers.join(', ')}</p>
                            </div>
                        )}

                        {game.publishers?.length > 0 && (
                            <div className="mb-4">
                                <p className="text-xs text-slate-500">Distribuidora</p>
                                <p className="text-sm text-blue-400">{game.publishers.join(', ')}</p>
                            </div>
                        )}

                        {game.genres?.length > 0 && (
                            <div>
                                <p className="text-xs text-slate-500 mb-2">Tags populares</p>
                                <div className="flex flex-wrap gap-2">
                                    {game.genres.map((genre) => (
                                        <span key={genre.id} className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded">
                                            {genre.description}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Coluna esquerda (pacotes + sobre + requisitos) + coluna direita (recursos) */}
                <div className="flex flex-col lg:flex-row items-start gap-6 mb-6">

                    <div className="flex-1 flex flex-col gap-6 w-full">

                        {/* Edições/pacotes */}
                        <div>
                            {game.package_groups?.map((group) => {
                                console.log(group.subs) // ADICIONA ESSA LINHA TEMPORARIAMENTE

                                return group.subs
                                    ?.filter((sub) => !sub.option_text?.includes('License'))
                                    .map((sub) => (
                                        <div key={sub.packageid} className="flex items-center justify-between bg-[#0E141B] rounded p-4 mb-3">
                                            <div>
                                                <p className="font-semibold">{game.name}</p>
                                                {group.description && (
                                                    <p className="text-xs text-blue-400">{group.description}</p>
                                                )}
                                            </div>

                                            <div className="flex items-center gap-3">
                                                {sub.percent_savings_text?.trim() && (
                                                    <span className="bg-[#A1CD44] text-[#0E141B] text-xs font-bold px-2 py-1 rounded">
                                                        {sub.percent_savings_text.trim()}
                                                    </span>
                                                )}

                                                <div
                                                    className="flex flex-col items-end text-sm"
                                                    dangerouslySetInnerHTML={{ __html: getPackagePriceHtml(sub) }}
                                                />

                                                <button
                                                    onClick={() => addToCart({
                                                        id: game.steam_appid || game.id,
                                                        name: game.name,
                                                        header_image: game.header_image,
                                                        final_price: sub.price_in_cents_with_discount,
                                                    })}
                                                    className="bg-[#4B619B] text-white text-sm px-4 py-2 rounded cursor-pointer"
                                                >
                                                    Adicionar ao carrinho
                                                </button>
                                            </div>
                                        </div>
                                    ))
                            })}
                        </div>

                        {/* Sobre o jogo + Requisitos de sistema */}
                        <div className="w-full p-[25px] rounded-[5px] bg-[#0E141B]">

                            <h2 className="text-slate-400 text-lg mb-4">Sobre {game.name}</h2>
                            <div
                                className="text-slate-300 text-sm leading-relaxed mb-8 [&_a]:text-blue-400"
                                dangerouslySetInnerHTML={{ __html: game.detailed_description }}
                            />

                            {(game.pc_requirements?.minimum || game.mac_requirements?.minimum || game.linux_requirements?.minimum) && (
                                <div>
                                    <h2 className="text-slate-400 text-lg mb-4">Requisitos de sistema</h2>

                                    <div className="flex gap-2 mb-4">
                                        {game.platforms?.windows && (
                                            <button onClick={() => setActiveTab('windows')} className={`cursor-pointer ${activeTab === 'windows' ? 'px-4 py-2 rounded bg-[#4B619B] text-white text-sm' : 'px-4 py-2 rounded bg-slate-800 text-slate-300 text-sm'}`}>Windows</button>
                                        )}
                                        {game.platforms?.mac && (
                                            <button onClick={() => setActiveTab('mac')} className={`cursor-pointer ${activeTab === 'mac' ? 'px-4 py-2 rounded bg-[#4B619B] text-white text-sm' : 'px-4 py-2 rounded bg-slate-800 text-slate-300 text-sm'}`}>macOS</button>
                                        )}
                                        {game.platforms?.linux && (
                                            <button onClick={() => setActiveTab('linux')} className={`cursor-pointer ${activeTab === 'linux' ? 'px-4 py-2 rounded bg-[#4B619B] text-white text-sm' : 'px-4 py-2 rounded bg-slate-800 text-slate-300 text-sm'}`}>Linux</button>
                                        )}
                                    </div>

                                    {activeTab === 'windows' && game.pc_requirements?.minimum && (
                                        <div className="flex flex-col md:flex-row gap-6">
                                            <div className="text-slate-300 text-sm flex-1 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: game.pc_requirements.minimum }} />
                                            {game.pc_requirements.recommended && (
                                                <div className="text-slate-300 text-sm flex-1 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: game.pc_requirements.recommended }} />
                                            )}
                                        </div>
                                    )}
                                    {activeTab === 'mac' && game.mac_requirements?.minimum && (
                                        <div className="text-slate-300 text-sm [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: game.mac_requirements.minimum }} />
                                    )}
                                    {activeTab === 'linux' && game.linux_requirements?.minimum && (
                                        <div className="text-slate-300 text-sm [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: game.linux_requirements.minimum }} />
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Coluna direita: Recursos */}
                    {game.categories?.length > 0 && (
                        <div className="w-full lg:w-[320px] shrink-0 flex flex-col items-start gap-[7px] p-[25px] rounded-[5px] bg-[#0E141B]">
                            <div className="w-16 h-6 justify-start text-slate-500 text-base font-normal">Recursos</div>

                            {game.categories.slice(0, 6).map((category) => {
                                const Icon = featureIcons[category.id] || Sparkles

                                return (
                                    <div
                                        key={category.id}
                                        className="w-full h-[34px] flex items-center gap-[10px] py-2 px-[13px] bg-slate-800 rounded"
                                    >
                                        <Icon size={18} className="text-blue-400 shrink-0" />
                                        <span className="text-blue-400 text-sm">{category.description}</span>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}