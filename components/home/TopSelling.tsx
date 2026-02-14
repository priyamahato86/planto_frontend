import { ShoppingBag } from 'lucide-react';

const products = [
    {
        name: 'Calathea plant',
        price: 'Rs. 309/-',
        image: 'https://images.pexels.com/photos/6208087/pexels-photo-6208087.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    },
    {
        name: 'Desk plant',
        price: 'Rs. 359/-',
        image: 'https://images.pexels.com/photos/7084309/pexels-photo-7084309.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    },
    {
        name: 'Calathea ai plant',
        price: 'Rs. 399/-',
        image: 'https://images.pexels.com/photos/6208086/pexels-photo-6208086.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    },
    {
        name: 'Cal 874 plant',
        price: 'Rs. 259/-',
        image: 'https://images.pexels.com/photos/7084302/pexels-photo-7084302.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    },
    {
        name: 'Show plant',
        price: 'Rs. 759/-',
        image: 'https://images.pexels.com/photos/3094208/pexels-photo-3094208.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    },
    {
        name: 'Calat O2 plant',
        price: 'Rs. 659/-',
        image: 'https://images.pexels.com/photos/6208087/pexels-photo-6208087.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    },
];

export default function TopSelling() {
    return (
        <section className="py-24 relative">
            {/* Background glow effect - Reusing for consistency */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#4caf50]/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Title */}
                <div className="flex justify-center mb-24">
                    <div className="relative pt-4 px-8 border-t-2 border-x-2 border-white/20 rounded-t-3xl">
                        <h2 className="text-4xl font-bold text-white tracking-wide">
                            Our Top Selling
                        </h2>
                        <div className="absolute top-0 left-0 w-full h-full border-t-2 border-x-2 border-[#4caf50]/50 rounded-t-3xl pointer-events-none absolute inset-0"></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24">
                    {products.map((product, i) => (
                        <div
                            key={i}
                            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[40px] p-6 pt-0 relative group hover:bg-white/10 transition duration-300"
                        >
                            {/* Floating Image */}
                            <div className="-mt-16 mb-4 flex justify-center relative z-10">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-48 h-48 object-contain drop-shadow-2xl hover:scale-110 transition duration-500"
                                />
                            </div>

                            <div className="text-center px-4 pb-4">
                                <h3 className="text-white font-semibold text-xl mb-2 tracking-wide">
                                    {product.name}
                                </h3>
                                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                                    {product.description}
                                </p>

                                <div className="flex items-center justify-between mt-auto">
                                    <p className="text-gray-200 font-bold text-xl">{product.price}</p>
                                    <button className="w-10 h-10 rounded-xl border border-white/30 flex items-center justify-center text-gray-300 hover:bg-white hover:text-black hover:border-white transition-all duration-300">
                                        <ShoppingBag size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
