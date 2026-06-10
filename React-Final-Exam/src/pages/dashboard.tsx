import { useEffect, useState } from "react";
import { Link } from "react-router";
import { fetchAllData } from "../services/services";

interface Coin {
    id: string;
    market_cap_rank: number;
    name: string;
    symbol: string;
    image: string;
    current_price: number;
    market_cap: number;
}

export default function Dashboard() {
    const [coins, setCoins] = useState<Coin[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const allData = async () => {
        try {
            setLoading(true);
            const data = await fetchAllData();
            setCoins(data);
        } finally {
            setLoading(false);
        }
    };

    const filterCoins = (coins: Coin[], query: string) => {
        const lowerQuery = query.toLowerCase();
        return coins.filter(
            (coins) =>
                coins.name.toLowerCase().includes(lowerQuery) ||
                coins.symbol.toLowerCase().includes(lowerQuery)
        );
    };

    useEffect(() => {
        allData();
    }, []);

    const filteredCoins = filterCoins(coins, search);

    const handleSearchChange = (e: any) => {
        setSearch(e.target.value);
    };

    return (
        <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-blue-500/30">
            <main className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">

                <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                            Crypto Intelligence Dashboard
                        </h1>
                        <p className="text-xs text-slate-400 mt-1">
                            Real-time tracking of dominant market capitalization networks
                        </p>
                    </div>
                </div>

                <section className="overflow-hidden rounded-2xl border border-slate-900 bg-slate-900/20 shadow-2xl backdrop-blur-md">

                    <div className="border-b border-slate-900 p-4 md:p-5">
                        <div className="relative flex w-full max-w-md items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 transition-all focus-within:border-blue-500/50 focus-within:ring-2 focus-within:ring-blue-500/10">
                            <svg
                                className="h-4 w-4 text-slate-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                value={search}
                                onChange={handleSearchChange}
                                placeholder="Search markets (e.g. BTC, Ethereum)..."
                                className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center gap-4 py-28">
                            <div className="relative flex h-10 w-10 items-center justify-center">
                                <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500/10 opacity-75" />
                                <div className="h-7 w-7 animate-spin rounded-full border-2 border-slate-800 border-t-blue-500" />
                            </div>
                            <p className="text-xs font-medium text-slate-400 tracking-wide animate-pulse">
                                Fetching global asset positions...
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-160 text-sm">
                                <thead>
                                    <tr className="border-b border-slate-900 bg-slate-900/40 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        <th className="px-6 py-4 pl-8 text-left font-medium">
                                            Rank
                                        </th>
                                        <th className="px-6 py-4 text-left font-medium">
                                            Asset Name
                                        </th>
                                        <th className="px-6 py-4 text-right font-medium">
                                            Market Valuation
                                        </th>
                                        <th className="px-6 py-4 pr-8 text-right font-medium">
                                            Aggregate Cap
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-900/60">
                                    {search.trim() !== "" && filteredCoins.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={4}
                                                className="px-6 py-16 text-center text-sm text-slate-500"
                                            >
                                                No matches detected for &quot;<span className="text-slate-300 font-medium">{search}</span>&quot;
                                            </td>
                                        </tr>
                                    )}
                                    {filteredCoins.map((coin) => (
                                        <tr
                                            key={coin.id}
                                            className="group transition-colors hover:bg-slate-900/60"
                                        >
                                            <td className="px-6 py-4 pl-8 tabular-nums font-medium text-slate-500 group-hover:text-slate-400">
                                                #{coin.market_cap_rank}
                                            </td>

                                            <td className="px-6 py-4">
                                                <Link
                                                    to={`/${coin.id}`}
                                                    className="inline-flex items-center gap-3.5"
                                                >
                                                    <div className="relative shrink-0">
                                                        <img
                                                            src={coin.image}
                                                            alt={coin.name}
                                                            className="h-8 w-8 rounded-xl border border-slate-800 bg-slate-950 p-0.5 transition-transform group-hover:scale-105"
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-200 transition-colors group-hover:text-blue-400">
                                                            {coin.name}
                                                        </p>
                                                        <p className="text-xs font-bold uppercase text-slate-500 group-hover:text-slate-400">
                                                            {coin.symbol}
                                                        </p>
                                                    </div>
                                                </Link>
                                            </td>

                                            <td className="px-6 py-4 text-right font-semibold tabular-nums text-white">
                                                ${coin.current_price.toLocaleString()}
                                            </td>

                                            <td className="px-6 py-4 pr-8 text-right tabular-nums text-slate-400 font-medium">
                                                ${coin.market_cap.toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}