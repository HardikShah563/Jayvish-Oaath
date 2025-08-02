import React from 'react'
import heroImage from '../assets/hero.png'


function Footer() {
    return (
        <div className="bg-black text-white z-30">
            <div className="flex justify-between items-center mx-auto py-16 px-8">
                <p>@OAATH ALl RIGHTS RESERVED</p>
                <p>DESIGN BY ADITYA</p>
            </div>

            <div className="border-t border-gray-800 py-12 px-8 relative overflow-hidden">
                <h1
                    className="text-[56px] md:text-[96px] lg:text-[200px] font-black tracking-[.07em] text-white leading-none select-none uppercase"
                >
                    OAATH
                </h1>
                <img
                    src={heroImage}
                    alt="Hero oaaths"
                    className="absolute bg-[#EAE1DA] left-1/2 top-5 -translate-x-1/2 -translate-y-[20%] w-56 md:w-96 lg:w-[20rem] object-contain z-10"
                    style={{
                        pointerEvents: 'none',
                    }}
                />
                <div className="flex justify-center space-x-8 mt-12 text-sm">
                    {['Terms', 'Privacy', 'Cookies', 'Accessibility'].map((item) => (
                        <span key={item} className="text-gray-500 hover:text-white cursor-pointer">
                            {item}
                        </span>
                    ))}
                </div>
            </div>
            <div className="flex justify-between items-center mx-auto py-16 px-8 text-gray-400">
                <p>PROVIDED AN EMAIL ADRESS <br /> WHERE CUSTOMER CAN SEND  <br /> THERE QUERIES</p>
                <p>NEW COLLECTION</p>
            </div>
        </div>
    );
}

export default Footer