import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { fetchCoinById } from "../services/services";

interface CoinDetail {
    id: string;
    name: string;
    symbol: string;
    image: string;
    current_price: number;
    market_cap: number;
    total_volume: number;
    high_24h: number;
    low_24h: number;
    price_change_percentage_24h: number;
}

export default function Detail() {
    const { id } = useParams<{ id: string }>();
    const [coin, setCoin] = useState<CoinDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);


    const CoinData = (data: any) => {
        return {
            id: data.id,
            name: data.name,
            symbol: data.symbol,
            image: data.image.large,
            current_price: data.market_data.current_price.usd,
            market_cap: data.market_data.market_cap.usd,
            total_volume: data.market_data.total_volume.usd,
            high_24h: data.market_data.high_24h.usd,
            low_24h: data.market_data.low_24h.usd,
            price_change_percentage_24h:
                data.market_data.price_change_percentage_24h,
        };
    };


    const loadCoin = async () => {
        if (!id) return;
        try {
            setLoading(true);
            setError(false);
            const data = await fetchCoinById(id);
            setCoin(CoinData(data));
        } catch {
            setError(true);
            setCoin(null);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {


        loadCoin();
    }, [id]);

    const isPositive = (coin?.price_change_percentage_24h ?? 0) >= 0;

    return (
        <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-blue-500/30">
            <main className="mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-12">
                <Link
                    to="/"
                    className="group mb-8 inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm font-medium text-slate-400 backdrop-blur-sm transition-all duration-200 hover:border-slate-700 hover:bg-slate-900 hover:text-slate-200"
                >
                    <span className="transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden>
                        ←
                    </span>{" "}
                    Back to Dashboard
                </Link>

                {loading ? (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-slate-900 bg-slate-900/20 py-32 backdrop-blur-md">
                        <div className="relative flex h-12 w-12 items-center justify-center">
                            <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500/20 opacity-75" />
                            <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-800 border-t-blue-500" />
                        </div>
                        <p className="text-sm font-medium text-slate-400 tracking-wide animate-pulse">
                            Securing real-time market data...
                        </p>
                    </div>
                ) : error || !coin ? (
                    <div className="rounded-3xl border border-slate-950 bg-slate-900/40 px-6 py-20 text-center backdrop-blur-md shadow-2xl">
                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 text-xl font-bold text-rose-400 border border-rose-500/20">
                            !
                        </div>
                        <p className="text-xl font-bold tracking-tight text-slate-200">
                            Asset Not Found
                        </p>
                        <p className="mt-2 text-sm text-slate-400 max-w-sm mx-auto">
                            We couldn't retrieve the details for this cryptocurrency. It may have been unlisted or the API rate-limit was reached.
                        </p>
                        <Link
                            to="/"
                            className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
                        >
                            Return to Dashboard
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <section className="relative overflow-hidden rounded-3xl border border-slate-800/60 bg-linear-to-b from-slate-900 to-slate-950 p-6 md:p-10 shadow-2xl">
                            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/10 blur-[80px]" />
                            <div className={`absolute -left-20 -bottom-20 h-64 w-64 rounded-full blur-[80px] ${isPositive ? 'bg-emerald-600/10' : 'bg-rose-600/10'}`} />

                            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                                <div className="flex items-center gap-5">
                                    <div className="relative shrink-0">
                                        <div className="absolute inset-0 rounded-2xl bg-slate-100/10 blur-md" />
                                        <img
                                            src={coin.image}
                                            alt={coin.name}
                                            className="relative h-16 w-16 rounded-2xl border border-slate-800 bg-slate-950 p-1 md:h-20 md:w-20"
                                        />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2.5">
                                            <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                                                {coin.name}
                                            </h1>
                                            <span className="rounded-md bg-slate-800/80 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-slate-400 border border-slate-700/50">
                                                {coin.symbol}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-xs text-slate-400">
                                            Live asset evaluation
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-start md:items-end gap-1">
                                    <p className="text-3xl font-bold tracking-tight tabular-nums text-white md:text-4xl">
                                        ${coin.current_price.toLocaleString()}
                                    </p>
                                    <span
                                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums border ${isPositive
                                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                            : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                                            }`}
                                    >
                                        <span>{isPositive ? "▲" : "▼"}</span>
                                        <span>
                                            {isPositive ? "+" : ""}
                                            {coin.price_change_percentage_24h.toFixed(2)}%
                                        </span>
                                        <span className="ml-1 text-[10px] font-medium opacity-60 uppercase">
                                            24h
                                        </span>
                                    </span>
                                </div>
                            </div>
                        </section>

                        <section className="grid gap-4 sm:grid-cols-2">
                            <div className="relative overflow-hidden rounded-2xl border border-slate-900 bg-slate-900/30 p-5 backdrop-blur-md transition-all duration-300 hover:border-slate-800/80 hover:bg-slate-900/50">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Market Capitalization
                                </p>
                                <p className="mt-2.5 text-xl font-bold tracking-tight tabular-nums text-slate-200">
                                    ${coin.market_cap.toLocaleString()}
                                </p>
                                <div className="absolute right-0 bottom-0 h-1.5 w-1/3 bg-blue-500/20 rounded-tl-full" />
                            </div>

                            <div className="relative overflow-hidden rounded-2xl border border-slate-900 bg-slate-900/30 p-5 backdrop-blur-md transition-all duration-300 hover:border-slate-800/80 hover:bg-slate-900/50">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Total 24h Volume
                                </p>
                                <p className="mt-2.5 text-xl font-bold tracking-tight tabular-nums text-slate-200">
                                    ${coin.total_volume.toLocaleString()}
                                </p>
                                <div className="absolute right-0 bottom-0 h-1.5 w-1/3 bg-purple-500/20 rounded-tl-full" />
                            </div>

                            <div className="relative overflow-hidden rounded-2xl border border-slate-900 bg-slate-900/30 p-5 backdrop-blur-md transition-all duration-300 hover:border-slate-800/80 hover:bg-slate-900/50">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                    24h High Range
                                </p>
                                <p className="mt-2.5 text-xl font-bold tracking-tight tabular-nums text-emerald-400">
                                    ${coin.high_24h.toLocaleString()}
                                </p>
                                <div className="absolute right-0 bottom-0 h-1.5 w-1/3 bg-emerald-500/20 rounded-tl-full" />
                            </div>

                            <div className="relative overflow-hidden rounded-2xl border border-slate-900 bg-slate-900/30 p-5 backdrop-blur-md transition-all duration-300 hover:border-slate-800/80 hover:bg-slate-900/50">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                    24h Low Range
                                </p>
                                <p className="mt-2.5 text-xl font-bold tracking-tight tabular-nums text-rose-400">
                                    ${coin.low_24h.toLocaleString()}
                                </p>
                                <div className="absolute right-0 bottom-0 h-1.5 w-1/3 bg-rose-500/20 rounded-tl-full" />
                            </div>
                        </section>
                    </div>
                )}
            </main>
        </div>
    );
}