import { Link, useLocation } from "react-router";

export default function Header() {
    const location = useLocation();
    const isDashboard = location.pathname === "/";

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">

                {/* Logo / Brand Positioning */}
                <Link
                    to="/"
                    className="flex items-center gap-2.5 group transition-opacity hover:opacity-90"
                >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 shadow-lg shadow-blue-500/5">
                        <svg
                            className="h-5 w-5 text-blue-400 transition-transform duration-300 group-hover:rotate-12"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                    </div>
                    <div>
                        <span className="text-sm font-bold tracking-tight text-white md:text-base">
                            CRYPTO<span className="text-blue-500">IQ</span>
                        </span>
                        <span className="hidden sm:inline-block ml-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-400">
                            Live
                        </span>
                    </div>
                </Link>

                {/* Navigation Actions */}
                <nav className="flex items-center gap-4">
                    <Link
                        to="/"
                        className={`text-xs font-semibold uppercase tracking-wider transition-colors ${isDashboard
                                ? "text-blue-400"
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                    >
                        Markets
                    </Link>

                    <a
                        href="https://www.coingecko.com/en/api"
                        target="_blank"
                        rel="noreferrer"
                        className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-200"
                    >
                        <span>API Node</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    </a>
                </nav>

            </div>
        </header>
    );
}