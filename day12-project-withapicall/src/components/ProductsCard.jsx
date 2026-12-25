
// human cykological reader by ai ,login system using rag ai using genrative ai projects.

import React, { useContext } from 'react';
import { MyStore } from '../context/Mycontext';

const ProductsCard = ({ product,isInCart }) => {

  let {setProductitems,IncrementQuantity,DecrementQuantity} = useContext(MyStore)

const addToCart = () =>  {
  setProductitems((prev) => [...prev , {...product, quantity: 1}])
  alert("product Added to Cart")
}

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 border border-gray-100">

      {/* Product Image */}
      <div className="relative bg-gray-50 h-64 flex items-center justify-center p-6">

        <span className="absolute top-4 left-4 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full capitalize">
          {product.category}
        </span>

        <img
          src={product.image}
          alt={product.title}
          className="h-44 w-full object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-yellow-500 text-sm">
            ⭐ {product.rating?.rate || 0}
          </span>
          <span className="text-gray-400 text-xs">
            ({product.rating?.count || 0} reviews)
          </span>
        </div>

        {/* Title */}
        <h2 className="text-lg font-bold text-gray-800 line-clamp-2 min-h-14 group-hover:text-blue-600 transition-colors">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-6 mt-3 line-clamp-3 min-h">
          {product.description}
        </p>

        {/* Price and Button */}
        <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-gray-100">

          <div>
            <p className="text-xs text-gray-400">Price</p>
            <h3 className="text-2xl font-extrabold text-gray-900">
              ${product.price}
            </h3>
          </div>

         {
          isInCart ?<button className='w-full bg-gray-600 gap-3 flex justify-center items-center'>
            <span className='text-4xl' onClick={() => DecrementQuantity(product.id)}>-</span>
            <span className='text-4xl'>{isInCart.quantity}</span>
            <span className='text-4xl' onClick={() => IncrementQuantity(product.id)}>+</span>
            </button> : <button onClick={addToCart} className="bg-gray-900 hover:bg-blue-600 text-white px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 active:scale-95">
            🛒 Add to Cart
          </button>
         }

        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
