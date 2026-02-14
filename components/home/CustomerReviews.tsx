import { Star, StarHalf } from 'lucide-react';

const reviews = [
    {
        name: 'Maln Josi',
        image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
        rating: 5,
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,'
    },
    {
        name: 'Alina Thakur',
        image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
        rating: 5,
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,'
    },
    {
        name: 'Max Makvana',
        image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
        rating: 5,
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,'
    }
];

export default function CustomerReviews() {
    return (
        <section className="py-24 relative">
            {/* Background glow effect - Reusing the one from BestO2 for consistency */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#4caf50]/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Title */}
                <div className="flex justify-center mb-16">
                    <div className="relative pt-4 px-8 border-t-2 border-x-2 border-white/20 rounded-t-3xl">
                        <h2 className="text-4xl font-bold text-white tracking-wide">
                            Customer Review
                        </h2>
                        {/* Green accents for the title border if needed, but the border-white/20 looks close to the glass effect. 
                 If the user insists on green, we can change border-white/20 to border-[#4caf50]/50 or similar. 
                 Based on the image "Our Best o2" had green, but "Customer Review" in the prompt image looks white/light gray. 
                 Wait, looking closely at the prompt image for Customer Review, the border IS green. 
                 Let's make it green.
             */}
                        <div className="absolute top-0 left-0 w-full h-full border-t-2 border-x-2 border-[#4caf50]/50 rounded-t-3xl pointer-events-none absolute inset-0"></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, i) => (
                        <div
                            key={i}
                            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[40px] p-8 hover:bg-white/10 transition duration-300"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <img
                                    src={review.image}
                                    alt={review.name}
                                    className="w-14 h-14 rounded-full object-cover border-2 border-white/10"
                                />
                                <div>
                                    <h3 className="text-white font-bold text-lg tracking-wide">{review.name}</h3>
                                    <div className="flex items-center gap-1 text-[#FFD700] mt-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill="#FFD700" strokeWidth={0} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed opacity-80">
                                {review.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
