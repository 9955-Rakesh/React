import React, { useContext } from 'react'
import { MyShop } from '../context/MyCart';

const Cart = () => {

  const {cartitems} = useContext(MyShop);

  const total = cartitems.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  )


  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Your Cart</h1>

        {cartitems.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-lg font-medium text-gray-700">Your cart is empty</p>
            <p className="mt-2 text-sm text-gray-500">
              Add some products and they’ll show up here.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <section className="space-y-4">
              {cartitems.map((item, index) => (
                <article
                  key={item.id ?? index}
                  className="flex gap-4 rounded-xl bg-white p-4 shadow-sm sm:gap-6"
                >
                  <img
                    src={item.image}
                    alt={item.name || 'Product'}
                    className="h-24 w-24 rounded-lg bg-gray-100 object-cover sm:h-32 sm:w-32"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-between py-1 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="truncate font-semibold text-gray-900">
                        {item.name}
                      </h2>
                      {item.description && (
                        <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                          {item.description}
                        </p>
                      )}
                      <p className="mt-2 text-sm text-gray-500">
                        Quantity: {item.quantity || 1}
                      </p>
                    </div>

                    <p className="mt-3 font-semibold text-gray-900 sm:mt-0">
                      ${(Number(item.price || 0) * Number(item.quantity || 1)).toFixed(2)}
                    </p>
                  </div>
                </article>
              ))}
            </section>

            <aside className="h-fit rounded-xl bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
              <div className="mt-5 flex justify-between border-t border-gray-100 pt-4">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold text-gray-900">${total.toFixed(2)}</span>
              </div>
              <button className="mt-6 w-full rounded-lg bg-gray-900 px-4 py-3 font-medium text-white transition hover:bg-gray-700">
                Continue to checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}

export default Cart