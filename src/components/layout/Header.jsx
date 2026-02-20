import Image from "next/image";
import Link from "next/link";

const Header = ({search = false}) => {
    return (
        <header className={"sticky top-0 z-100 flex justify-between items-center px-8 py-2 bg-white"}>
            <div className={"flex gap-x-4 items-center"}>
                <Link href={'/'}>
                    <Image src="/images/logo/logo.svg" width={120} height={100} alt="Hero" />
                </Link>
                {search && (
                    <div className="flex items-center border border-gray-300 rounded-md px-3 py-1.5 gap-2 flex-1 max-w-xs">
                        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                        <input type="text" placeholder="San Francisco, CA, United States" className="text-sm text-gray-700 outline-none bg-transparent w-full" />
                    </div>
                )}
            </div>
            <div className={'flex gap-x-2'}>
                <Link className={'px-3 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-sm text-sm font-semibold transition-all duration-200'} href="/pro">For Business</Link>
                <Link className={'px-3 py-2 text-black rounded-sm text-sm font-semibold transition-all duration-200'} href={'/deals'}>Daily Deals</Link>
                <Link className={'px-3 py-2 text-black rounded-sm text-sm font-semibold transition-all duration-200'} href={'/'}>Professionals</Link>
                <Link className={'px-3 py-2 text-black rounded-sm text-sm font-semibold transition-all duration-200'} href={'/'}>Gallery</Link>
                <Link className={'px-3 py-2 text-black rounded-sm text-sm font-semibold transition-all duration-200'} href={'/login'}>Login</Link>
            </div>
        </header>
    );
}

export default Header;