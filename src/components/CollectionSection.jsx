import React from 'react';
import { cards } from '../constants/data';


const CollectionSection = () => (
  <div className="py-20 bg-[#F8F6F4] px-4 flex justify-center items-center">
    <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-10">
      {cards.map((card, i) => (
        <div
          key={i}
          className="group relative overflow-hidden  min-h-[420px] flex flex-col justify-end"
        >
          {/* Background Image */}
          <img
            src={card.img}
            alt="product"
            className="absolute inset-0 w-full h-full object-contain transform group-hover:scale-105 transition duration-500"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-0" />

          {/* Content */}
          <div className="relative z-10 p-6 flex flex-col justify-end h-full text-center space-y-6">
            {/* Description */}
            <p className="text-gray-300 font-semibold text-lg p-10 md:text-xl">
              {card.description}
            </p>

            {/* Explore Button */}
            {card.button && (
              <button className="mx-auto px-6 py-2 rounded-full text-white border border-white/40 hover:bg-white hover:text-black transition-all duration-300 font-semibold tracking-wide shadow-sm backdrop-blur-sm">
                EXPLORE
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default CollectionSection;
