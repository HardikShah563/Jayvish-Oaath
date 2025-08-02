import React from "react";
import newletterimage from "../assets/newsletter.png";

export default function NewsLetter() {
    return (
        <section className=" bg-[#ECE2D9] my-30 px-4 py-24 relative flex items-center justify-center overflow-hidden">
            <div className="text-center relative z-10">
                {/* Text Layer */}
                <h1
                    className="text-[48px] md:text-[80px] lg:text-[96px] font-black tracking-wide text-black uppercase leading-tight select-none"

                >
                    SUBSCRIBE TO OUR <br /> NEWSLETTER
                </h1>
                <img
                    src={newletterimage}
                    alt="newsletter oaath"
                    className="absolute  w-[50%] h-auto transform -translate-y-[50%] translate-x-[50%]  z-3 "
                />
            </div>
            <input
                type="email"
                placeholder="ENTER YOUR MAIL"
                className="absolute bg-white p-3 rounded-full  w-[20%] h-auto transform translate-y-[300%] outline-none  z-10 "
                required
            />

        </section>
    );
}
