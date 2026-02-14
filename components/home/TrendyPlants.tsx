import { ShoppingBag } from 'lucide-react';

export default function TrendyPlants() {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background with overlay to blend with global dark theme */}
            <div className="absolute top-0 left-0 w-full h-full z-0 opacity-30 pointer-events-none">
                <img
                    src="https://images.pexels.com/photos/7084308/pexels-photo-7084308.jpeg?auto=compress&cs=tinysrgb&w=1260"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0D180D]/90" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <h2 className="text-4xl font-bold text-white text-center mb-32 tracking-wide">
                    Our Trendy plants
                </h2>

                <div className="space-y-32">
                    {/* Card 1: Image Left, Text Right */}
                    <div className="bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-[100px] p-8 md:p-16 relative">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="relative -mt-40 md:-mt-56 flex justify-center md:justify-start pl-0 md:pl-12">
                                <img
                                    src="https://images.pexels.com/photos/7084309/pexels-photo-7084309.jpeg?auto=compress&cs=tinysrgb&w=600"
                                    alt="Small Desk Ai Plant"
                                    className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl rounded-full"
                                />
                            </div>
                            <div className="text-white space-y-6">
                                <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                                    For Small Desk Ai Plant
                                </h3>
                                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                                    eiusmod tempor incididunt ut labore et dolore magna aliqua
                                </p>
                                <p className="text-white text-3xl font-bold">Rs. 599/-</p>
                                <div className="flex items-center gap-4 pt-4">
                                    <button className="px-8 py-3 rounded-xl border border-white/30 text-white hover:bg-white hover:text-[#1a2e1a] transition duration-300">
                                        Buy Now
                                    </button>
                                    <button className="w-12 h-12 rounded-xl border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#1a2e1a] transition duration-300">
                                        <ShoppingBag size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Text Left, Image Right */}
                    <div className="bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-[100px] p-8 md:p-16 relative">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="text-white space-y-6 order-2 md:order-1 pl-0 md:pl-12">
                                <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                                    For Small Desk Ai Plant
                                </h3>
                                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                                    eiusmod tempor incididunt ut labore et dolore magna aliqua
                                </p>
                                <p className="text-white text-3xl font-bold">Rs. 599/-</p>
                                <div className="flex items-center gap-4 pt-4">
                                    <button className="px-8 py-3 rounded-xl border border-white/30 text-white hover:bg-white hover:text-[#1a2e1a] transition duration-300">
                                        Buy Now
                                    </button>
                                    <button className="w-12 h-12 rounded-xl border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#1a2e1a] transition duration-300">
                                        <ShoppingBag size={20} />
                                    </button>
                                </div>
                            </div>
                            <div className="relative -mt-40 md:-mt-56 order-1 md:order-2 flex justify-center md:justify-end pr-0 md:pr-12">
                                <img
                                    src="https://images.pexels.com/photos/6208087/pexels-photo-6208087.jpeg?auto=compress&cs=tinysrgb&w=600"
                                    alt="Small Desk Ai Plant"
                                    className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl rounded-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
