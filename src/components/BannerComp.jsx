import { Link } from "react-router-dom";
import { FiShoppingCart, FiBook } from "react-icons/fi";

export default function BannerComp() {
    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#2563eb] mb-10 shadow-2xl shadow-blue-900/40">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-20 w-40 h-40 bg-blue-400/10 rounded-full translate-y-1/2" />
            <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-white/5 rounded-full" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-8 py-12 md:py-16 gap-8">
                <div className="flex-1 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-blue-200 text-xs font-medium mb-4">
                        <FiBook className="text-blue-300" />
                        Toko Buku Digital #1 Indonesia
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
                        Temukan Buku
                        <br />
                        <span className="text-blue-300">Favoritmu</span> Disini
                    </h1>
                    <p className="text-blue-200 text-sm md:text-base mb-8 max-w-md">
                        Ribuan koleksi buku berkualitas dari berbagai genre. Mulai petualangan membacamu hari ini!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
      
                        <Link to="/cart" className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-medium px-6 py-3 rounded-xl hover:bg-white/20 transition-all duration-200 text-sm border border-white/20">
                            <FiShoppingCart />
                            Keranjang
                        </Link>
                    </div>
                </div>

                <div className="hidden md:flex flex-col items-center gap-3 flex-shrink-0">
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { color: "bg-red-400", rotate: "-rotate-6", h: "h-32", w: "w-20" },
                            { color: "bg-pink-400", rotate: "rotate-3", h: "h-28", w: "w-18" },
                            { color: "bg-green-400", rotate: "rotate-6", h: "h-36", w: "w-20" },
                            { color: "bg-orange-400", rotate: "-rotate-3", h: "h-28", w: "w-18" },
                        ].map((book, i) => (
                            <div key={i} className={`${book.color} ${book.rotate} ${book.h} ${book.w} rounded-lg shadow-xl opacity-80`} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}