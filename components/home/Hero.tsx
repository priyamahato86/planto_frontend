import { Button } from '@/components/ui/button';
import { Play, Star, ChevronRight, MoreHorizontal } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-48 pb-20 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Dark Nature Background"
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-[#0c1f0c]/60" />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-10">
                    <h1 className="text-6xl md:text-8xl font-bold text-white leading-tight tracking-tight">
                        Breath Natural
                    </h1>
                    <p className="text-gray-200 text-lg md:text-xl max-w-lg leading-relaxed opacity-90">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                        eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>

                    <div className="flex items-center gap-8">
                        <Button className="bg-transparent border border-white/50 text-white hover:bg-white hover:text-[#1a2e1a] px-10 py-7 rounded-2xl text-lg backdrop-blur-sm transition-all duration-300">
                            Explore
                        </Button>
                        <div className="flex items-center gap-4 cursor-pointer group">
                            <div className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#1a2e1a] transition-all duration-300">
                                <Play size={24} fill="currentColor" className="ml-1" />
                            </div>
                            <span className="text-white font-medium text-lg group-hover:text-white/80 transition">Live Demo...</span>
                        </div>
                    </div>

                    {/* Glassmorphic Review Card */}
                    <div className="inline-flex items-center gap-5 bg-white/10 backdrop-blur-md border border-white/10 rounded-[30px] p-5 pr-10 mt-8">
                        <div className="relative">
                            <img
                                src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100"
                                alt="Alina Patel"
                                className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
                            />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg">Alina Patel</h3>
                            <div className="flex items-center gap-1 mt-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} fill="#FFD700" strokeWidth={0} />
                                ))}
                            </div>
                            <p className="text-gray-300 text-xs mt-2 max-w-[200px] leading-snug">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit...
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Content - The Card */}
                <div className="relative flex justify-center lg:justify-end">
                    <div className="relative w-full max-w-[380px] h-[520px] bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[60px] p-8 flex flex-col items-center text-center group hover:bg-white/10 transition duration-500">

                        {/* Plant Image - Floating */}
                        <div className="relative w-64 h-72 -mt-20 mb-4 z-20">
                            <img
                                src="/images/best_o2_plant.png"
                                alt="Aglaonema Plant"
                                className="w-full h-full object-contain drop-shadow-2xl grayscale-[20%] group-hover:grayscale-0 transition duration-500"
                            />
                        </div>

                        <div className="space-y-2 mb-8 mt-auto">
                            <p className="text-gray-300 text-lg font-medium tracking-wide">Trendy House Plant</p>
                            <h2 className="text-4xl font-bold text-white tracking-wide">Calathea plant</h2>
                        </div>

                        <div className="w-full mt-4 flex items-center justify-between px-2 pb-2">
                            <Button className="bg-transparent border border-white/30 text-white hover:bg-white hover:text-[#1a2e1a] px-8 py-6 rounded-2xl text-lg backdrop-blur-sm">
                                Buy Now
                            </Button>
                            <button className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#1a2e1a] transition-all duration-300">
                                <ChevronRight size={24} />
                            </button>
                        </div>

                        <div className="mt-6 mb-2">
                            <MoreHorizontal className="text-white/30" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
