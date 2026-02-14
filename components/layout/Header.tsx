'use client';

import { Search, ShoppingBag, Menu, ChevronDown, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a2e1a]/95 backdrop-blur-sm border-b border-[#2a3e2a]">
            <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#7cb342] rounded-lg flex items-center justify-center">
                        <div className="text-white text-xl">🌱</div>
                    </div>
                    <span className="text-white text-xl font-semibold">Planto.</span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <a href="#" className="text-white hover:text-[#7cb342] transition">
                        Home
                    </a>
                    <a
                        href="#"
                        className="text-gray-300 hover:text-[#7cb342] transition flex items-center gap-1"
                    >
                        Plant Type's <ChevronDown size={16} />
                    </a>
                    <a
                        href="#"
                        className="text-gray-300 hover:text-[#7cb342] transition"
                    >
                        More
                    </a>
                    <a
                        href="#"
                        className="text-gray-300 hover:text-[#7cb342] transition"
                    >
                        Contact
                    </a>
                </div>

                <div className="flex items-center gap-8">
                    <button className="text-white hover:text-[#7cb342] transition">
                        <Search size={20} />
                    </button>
                    <button className="text-white hover:text-[#7cb342] transition">
                        <ShoppingBag size={20} />
                    </button>
                    <button
                        className="text-white hover:text-[#7cb342] transition md:hidden"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-[#1a2e1a] border-b border-[#2a3e2a] p-6 animate-in slide-in-from-top-2">
                    <div className="flex flex-col gap-4">
                        <a href="#" className="text-white hover:text-[#7cb342] transition text-lg">
                            Home
                        </a>
                        <a href="#" className="text-gray-300 hover:text-[#7cb342] transition text-lg flex items-center justify-between">
                            Plant Type's <ChevronDown size={16} />
                        </a>
                        <a href="#" className="text-gray-300 hover:text-[#7cb342] transition text-lg">
                            More
                        </a>
                        <a href="#" className="text-gray-300 hover:text-[#7cb342] transition text-lg">
                            Contact
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
