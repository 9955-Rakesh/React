import React from 'react'

const ProductsCard = ({ product }) => {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-64 items-center justify-center bg-gray-50 p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="p-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-indigo-600">
          {product.category}
        </p>

        <h2 className="line-clamp-2 min-h-12 text-base font-semibold text-gray-900">
          {product.title}
        </h2>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-amber-400">★</span>
          <span className="text-sm font-medium text-gray-700">
            {product.rating?.rate}
          </span>
          <span className="text-sm text-gray-400">
            ({product.rating?.count} reviews)
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ${product.price}
          </span>

          <button
            type="button"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductsCard 