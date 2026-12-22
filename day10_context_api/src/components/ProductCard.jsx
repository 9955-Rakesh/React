
import React, { useContext } from "react";
import { MyShop } from "../context/MyCart";

const ProductCard = ({ product }) => {

  const {setCartItems} = useContext(MyShop)

  if (!product) return null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gray-50 p-6">
        <span className="absolute left-4 top-4 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
          {product.category}
        </span>

        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-5">
        <h2 className="mb-2 line-clamp-2 min-h-12 text-base font-semibold leading-6 text-gray-800">
          {product.title}
        </h2>

        <p className="mb-4 line-clamp-3 text-sm leading-5 text-gray-500">
          {product.description}
        </p>

        {/* Rating and Price */}
        <div className="mt-auto flex items-center justify-between gap-2">
          <div>
            <p className="text-xs text-gray-400">Price</p>
            <p className="text-2xl font-bold text-gray-900">
              ${Number(product.price).toFixed(2)}
            </p>
          </div>

          <div className="rounded-lg bg-amber-50 px-3 py-2 text-right">
            <p className="text-sm font-bold text-amber-600">
              ★ {product.rating?.rate ?? "N/A"}
            </p>
            <p className="text-xs text-gray-500">
              {product.rating?.count ?? 0} reviews
            </p>
          </div>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={() => setCartItems(prev => [...prev,product])}

          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition-colors duration-200 hover:bg-indigo-700 active:scale-[0.98]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          Add to Cart
        </button>
      </div>
    </article>
  );
};


export default ProductCard