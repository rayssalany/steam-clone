import Valve from '../../assets/Valve.png'
import Steam from '../../assets/Steam.svg'
import TwitterX from '../../assets/TwitterX.svg'
import Facebook from '../../assets/Facebook.svg'


export function Footer() {
    const legalLinks = ['About Valve', 'Jobs', 'Steamworks', 'Steam Distribution', 'Support']
    const policyLinks = ['Privacy Policy', 'Legal', 'Steam Subscriber Agreement', 'Refunds', 'Cookies']

    return (
        <footer className="bg-[#171a21] text-slate-400 px-10 py-8">
            <div className="flex justify-between items-start gap-10">
                <div className="flex flex-col gap-4 max-w-xs">
                    <div className="flex items-center gap-2">
                        <span className="">
                            <img src={Valve} alt="logo da Valve" />
                        </span>
                        <span className=""> <img src={Steam} alt="logo da Steam" /></span>
                    </div>

                    <p className="text-xs leading-relaxed">
                        © 2023 Valve Corporation. All rights reserved.
                        All trademarks are property of their respective
                        owners in the US and other countries.
                        VAT included in all prices where applicable.
                    </p>
                </div>


                <ul className="flex flex-col gap-2 text-sm">
                    {legalLinks.map((link) => (
                        <li key={link}>
                            <a href="#" className="text-[#F3F3F3] hover:text-white">{link}</a>
                        </li>
                    ))}
                </ul>

                <ul className="flex flex-col gap-2 text-sm">
                    {policyLinks.map((link) => (
                        <li key={link}>
                            <a href="#" className="text-[#F3F3F3] hover:text-white">{link}</a>
                        </li>
                    ))}
                </ul>

                <div className="flex gap-4">
                    <img src={Facebook} alt="logo Facebook" className="w-5 h-5" />
                    <img src={TwitterX} alt="logo TwitterX" className="w-5 h-5" />
                </div>
            </div>
        </footer>
    )
}