import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

const ProductDetail = () => {
  const { id } = useParams()
  const [singleProductData, setSingleProductData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const getSingleProductData = async () => {
      try {
        setLoading(true)
        setError('')

        const res = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        )

        setSingleProductData(res.data)
      } catch (error) {
        console.log('detail api error', error)
        setError('Product load nahi ho paya.')
      } finally {
        setLoading(false)
      }
    }

    getSingleProductData()
  }, [id])

  if (loading) {
    return <p className="p-8">Loading product...</p>
  }

  if (error) {
    return <p className="p-8 text-red-600">{error}</p>
  }

  if (!singleProductData) {
    return <p className="p-8">Product nahi mila.</p>
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto grid max-w-5xl gap-10 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
        <div className="flex h-80 items-center justify-center rounded-xl bg-gray-50 p-6">
          <img
            src={singleProductData.image}
            alt={singleProductData.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm capitalize text-indigo-600">
            {singleProductData.category}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            {singleProductData.title}
          </h1>

          <p className="mt-4 leading-7 text-gray-600">
            {singleProductData.description}
          </p>

          <p className="mt-6 text-2xl font-bold text-gray-900">
            ${Number(singleProductData.price).toFixed(2)}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Rating: {singleProductData.rating?.rate ?? 0}
            {' '}({singleProductData.rating?.count ?? 0} reviews)
          </p>
        </div>
      </div>
    </main>
  )
}

export default ProductDetail