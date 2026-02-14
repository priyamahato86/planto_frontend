import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BestO2() {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#4caf50]/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Title */}
                <div className="flex justify-center mb-16">
                    <div className="relative pt-4 px-8 border-t-2 border-x-2 border-white/20 rounded-t-3xl">
                        <h2 className="text-4xl font-bold text-white tracking-wide">
                            Our Best o2
                        </h2>
                        <div className="absolute top-0 left-0 w-full h-full border-t-2 border-x-2 border-[#4caf50]/50 rounded-t-3xl pointer-events-none absolute inset-0"></div>
                    </div>
                </div>

                {/* Glassmorphism Card */}
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[50px] p-8 md:p-12 relative">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Image Section */}
                        <div className="relative">
                            <div className="relative z-10">
                                {/* Placeholder for the specific plant image. Using a similar vibrant green plant image */}
                                <img
                                    src="/images/best_o2_plant.png"
                                    alt="Best O2 Plant"
                                    className="w-full h-auto object-contain drop-shadow-2xl rounded-2xl"
                                    style={{ maxHeight: '500px' }}
                                />
                            </div>
                        </div>

                        {/* Content Section */}
                        <div className="text-white space-y-8">
                            <h3 className="text-4xl md:text-5xl font-bold leading-tight text-gray-200">
                                We Have Small And Best O2 Plants Collection's
                            </h3>

                            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                </p>
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                </p>
                            </div>

                            <div className="flex items-center justify-between pt-8">
                                <Button
                                    variant="outline"
                                    className="bg-transparent border-white/30 text-white hover:bg-white hover:text-[#1a2e1a] rounded-xl px-8 h-12 text-lg hover:border-white transition-all duration-300"
                                >
                                    Explore
                                </Button>

                                <div className="flex items-center gap-4">
                                    <button className="text-gray-400 hover:text-white transition">
                                        <ChevronLeft size={24} />
                                    </button>
                                    <span className="text-lg font-medium tracking-widest">01/04</span>
                                    <button className="text-gray-400 hover:text-white transition">
                                        <ChevronRight size={24} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Pagination Indicators */}
                <div className="flex items-center justify-center gap-3 mt-12">
                    <div className="w-8 h-1.5 bg-white rounded-full" />
                    <div className="w-2 h-1.5 bg-gray-600 rounded-full" />
                    <div className="w-2 h-1.5 bg-gray-600 rounded-full" />
                </div>
            </div>
        </section>
    );
}
