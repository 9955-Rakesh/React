
import React from 'react';

const CartItems = ({ product, onRemove, onIncrease, onDecrease }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-all duration-300">

      <div className="flex flex-col sm:flex-row gap-5">

        {/* Product Image */}
        <div className="w-full sm:w-32 h-32 bg-gray-50 rounded-xl flex items-center justify-center p-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 flex flex-col justify-between">

          <div>
            <span className="text-xs text-blue-600 font-semibold uppercase">
              {product.category}
            </span>

            <h2 className="text-lg font-bold text-gray-800 mt-1 line-clamp-2">
              {product.title}
            </h2>

            <p className="text-sm text-gray-500 mt-2 line-clamp-2">
              {product.description}
            </p>
          </div>

          {/* Price and Quantity */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-4">

            <h3 className="text-xl font-bold text-gray-900">
              ${(product.price * product.quantity).toFixed(2)}
            </h3>

            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">

              <button
                onClick={() => onDecrease(product.id)}
                className="px-3 py-2 hover:bg-gray-100 font-bold"
              >
                -
              </button>

              <span className="px-4 py-2 font-semibold">
                {product.quantity}
              </span>

              <button
                onClick={() => onIncrease(product.id)}
                className="px-3 py-2 hover:bg-gray-100 font-bold"
              >
                +
              </button>

            </div>

            <button
              onClick={() => onRemove(product.id)}
              className="text-red-500 hover:text-red-700 text-sm font-semibold"
            >
              🗑 Remove
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
