import image from "../assets/feature.png"

function FeatureSection() {
    return (
        <section className="w-full max-w-6xl mx-auto py-20 px-4 grid grid-cols-1 md:grid-cols-2 gap-14">
            {/* Left: Sweatshirt */}
            <div className="flex flex-col items-center md:items-start">
                <div className="relative bg-[#EAE1DA] w-full flex justify-center mb-9">
                    <img
                        src={image}
                        alt="Sweatshirt"
                        className="w-80 h-96 object-cover"
                    />
                </div>
                <h2 className="flex items-center text-5xl md:text-4xl font-bold font-anton tracking-widest mb-3">
                    <span className="mr-4 text-neutral-800 text-8xl">01</span>
                    <span className="uppercase text-neutral-700 text-4xl">Sweatshirt</span>
                </h2>
                <p className="mr-2 text-gray-500 leading-relaxed max-w-md text-lg">
                    Sweatshirts are particularly favoured for styles, colors, and designs. Their relaxed and especially during colder seasons.
                </p>
            </div>

            {/* Right: Athletic */}
            <div className="flex flex-col items-center md:items-start">
                <div className="relative bg-[#EAE1DA] w-full flex justify-center mb-9">
                    <img
                        src={image}
                        alt="Sweatshirt"
                        className="w-80 h-96 object-cover"
                    />
                </div>
                <h2 className="flex items-center text-5xl md:text-4xl font-bold font-anton tracking-widest mb-3">
                    <span className="mr-4 text-neutral-800 text-8xl">02</span>
                    <span className="uppercase text-neutral-700 text-4xl">Athletic</span>
                </h2>
                <p className="mt-2 text-gray-500 leading-relaxed max-w-md text-lg">
                    An “athletic oaath” refers to a specific type of oaath designed with features tailored for athletic activities and sports.
                </p>
            </div>
        </section>
    );
}

export default FeatureSection;
