import React from "react";

function ProductGrid() {
  const products = [
    {
      price: "$14.99",
      img: "https://i.pinimg.com/1200x/12/fe/1d/12fe1da981f57cc107431aae87d75ee0.jpg",
    },
    {
      price: "$18.99",
      img: "https://i.pinimg.com/1200x/12/fe/1d/12fe1da981f57cc107431aae87d75ee0.jpg",
    },
    {
      price: "$20.99",
      img: "https://i.pinimg.com/1200x/12/fe/1d/12fe1da981f57cc107431aae87d75ee0.jpg",
    },
    {
      price: "$24.99",
      img: "https://i.pinimg.com/1200x/12/fe/1d/12fe1da981f57cc107431aae87d75ee0.jpg",
    },
  ];

  return (
    <div className="py-16 px-6 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="relative overflow-hidden group shadow-lg bg-white"
            >
              {/* Image with gradient overlay */}
              <div className="relative h-96 w-full">
                <img
                  src={product.img}
                  alt={`Product ${index + 1}`}
                  className="h-full w-full object-cover transform group-hover:scale-105 transition duration-300"
                />

                {/* Gradient overlay at top */}
                <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/60 to-transparent z-10" />

                {/* Price Tag */}
                <div className="absolute top-4 left-4 z-20 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md backdrop-blur-sm">
                  {product.price}
                </div>

                {/* Top-right Icon Button */}
                <div className="absolute top-4 right-4 z-20 bg-white/80 hover:bg-white text-gray-800 px-2 py-1 rounded-full shadow-md transition duration-200 cursor-pointer">
                  <span className="text-lg">↗</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductGrid;
