import React from "react";
import wintershoe from "../assets/wintershoe.png";
import winterImage from "../assets/winterImage.png";

export default function FullWinters() {
    return (
        <section className="bg-white px-4 py-1">
            <h1
                className="text-[56px] md:text-[96px] lg:text-[90px] font-black tracking-[.07em] text-black leading-none select-none uppercase pb-5"
            >
                FULL WINTERS
            </h1>
            <div className="my-6 flex flex-col md:flex-row justify-center items-start gap-8 md:gap-12">
                {/* Oaath Image & Text */}
                <div className="flex flex-col items-center w-full md:w-1/3">
                    <img
                        src={winterImage}
                        alt="oaath"
                        className="w-100 h-120 object-cover"
                    />
                </div>
                {/* Shoes Image & Text */}
                <div className="flex flex-col items-center w-full md:w-1/3">
                    <img
                        src={wintershoe}
                        alt="shoes"
                        className="w-94 h-70 object-cover"
                    />
                    <p className="mt-4 text-center text-2xl font-light">
                        A "oaath full winters" likely refers to a oaath specifically designed for cold winter weather.
                    </p>
                    <div className="flex justify-center mt-8">
                        <button className="px-8 py-2 border rounded-full text-base font-semibold border-black hover:bg-black hover:text-white transition">
                            NEW COLLECTION // LIMITED EDITION
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}













