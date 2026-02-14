import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronDown } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#1a2e1a] py-16 text-white border-t border-[#2a3e2a]">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                    {/* Column 1: Logo & Text */}
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 relative">
                                <div className="absolute bottom-0 w-full h-3/4 bg-[#e5a06d] rounded-b-lg rounded-t-sm" />
                                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-8 flex items-center justify-center">
                                    <div className="text-[#4caf50] text-3xl">🪴</div>
                                </div>
                            </div>
                            <span className="text-2xl font-bold tracking-wide">Planto.</span>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                            eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="md:pl-12">
                        <h3 className="font-bold text-lg mb-6">Quick Link's</h3>
                        <ul className="space-y-4">
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-white transition flex items-center gap-1"
                                >
                                    Plant Type's <ChevronDown size={14} />
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition">
                                    Contact
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition">
                                    Privacy
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Subscribe */}
                    <div>
                        <h3 className="font-bold text-lg mb-6">For Every Update's</h3>
                        <div className="flex items-center border border-white/30 rounded-md bg-[#1a2e1a] overflow-hidden">
                            <Input
                                type="email"
                                placeholder="Enter Email..."
                                className="bg-transparent border-0 text-white placeholder:text-gray-500 focus-visible:ring-0 px-4 h-12 flex-1 rounded-none outline-none ring-0 focus:ring-0"
                            />
                            <Button className="bg-white text-black hover:bg-gray-200 rounded-none px-6 font-bold h-12 border-0">
                                SUBSCRIBE
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Bottom Row: Socials & Copyright */}
                <div className="flex flex-col md:flex-row items-center justify-between pt-8">
                    <div className="flex items-center gap-8 mb-4 md:mb-0">
                        <a
                            href="#"
                            className="font-bold tracking-widest hover:text-[#7cb342] transition"
                        >
                            FB
                        </a>
                        <a
                            href="#"
                            className="font-bold tracking-widest hover:text-[#7cb342] transition"
                        >
                            TW
                        </a>
                        <a
                            href="#"
                            className="font-bold tracking-widest hover:text-[#7cb342] transition"
                        >
                            LI
                        </a>
                    </div>

                    <div className="text-gray-400 text-sm pr-12">
                        Planto © All right reserve
                    </div>
                </div>
            </div>
        </footer>
    );
}
