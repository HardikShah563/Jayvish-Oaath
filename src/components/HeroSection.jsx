import React from 'react'
import heroImage from '../assets/hero.png'

function HeroSection() {
    return (
        <section className="relative w-full bg-white pb-3 min-h-[85vh] flex flex-col justify-between">
            {/* Tagline */}
            <div className="flex justify-end pt-8 px-4 md:px-16">
                <span className="text-xs md:text-xl text-gray-700 font-semibold tracking-wide uppercase">
                    THE BEST OAATHS ARE ONLY HERE
                </span>
            </div>

            {/* "OAATH" Text with Centered PNG */}
            <div className="flex justify-center items-center relative mt-2 mb-0">
                {/* Large Geometric Heading */}
                <h1
                    className="text-[56px] md:text-[96px] lg:text-[200px] font-black tracking-[.07em] text-black leading-none select-none uppercase"

                >
                    OAATH
                </h1>
            </div>


            {/* Centered Hero Image (PNG) */}
            <img
                src={heroImage}
                alt="Hero oaaths"
                className="absolute left-1/2 top-2 -translate-x-1/2 -translate-y-[20%] w-56 md:w-96 lg:w-[30rem] object-contain z-10"
                style={{
                    pointerEvents: 'none',
                }}
            />


            {/* Call to Action  */}
            <div className="mx-auto z-10 py-10 px-4 md:px-16">
                <div className="bg-white  px-1 py-4  border-1 rounded-full border-gray-500 flex items-center space-x-8">
                    <span className="uppercase text-xs text-black-400 tracking-widest px-3 ">
                        DISCOVER OUR COLLECTION
                    </span>
                </div>
            </div>


        </section>
    );
}

export default HeroSection


