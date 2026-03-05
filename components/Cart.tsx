'use client'

import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'
import Link from 'next/link'

export default function Cart() {
  const { cart, isLoading, updateItemQuantity, removeItem } = useCart()

  if (isLoading) {
    return (
      <div className="p-4">
        <p className="text-gray-500">Loading cart...</p>
      </div>
    )
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="p-4 md:p-8">
        <h2 className="text-2xl font-bold text-primary mb-4">Your Cart</h2>
        <p className="text-gray-500 mb-6">Your cart is empty.</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-primary text-white hover:bg-primary-light transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  const formattedTotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD', // You may want to make this dynamic
  }).format(parseFloat(cart.totalPrice))

  return (
    <div className="p-4 md:p-8">
      <h2 className="text-2xl font-bold text-primary mb-6">Your Cart</h2>

      <div className="space-y-4 mb-8">
        {cart.items.map((item) => {
          const formattedPrice = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(parseFloat(item.price))

          return (
            <div
              key={item.lineId}
              className="flex gap-4 p-4 border border-gray-200 rounded-lg"
            >
              {item.image && (
                <Link href={`/products/${item.handle}`} className="flex-shrink-0">
                  <div className="relative w-20 h-20 md:w-24 md:h-24 overflow-hidden bg-accent rounded">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </Link>
              )}

              <div className="flex-1 min-w-0">
                <Link href={`/products/${item.handle}`}>
                  <h3 className="font-medium text-primary mb-1 hover:underline">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-sm text-gray-600 mb-2">{formattedPrice}</p>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateItemQuantity(item.lineId, item.quantity - 1)}
                      disabled={isLoading}
                      className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateItemQuantity(item.lineId, item.quantity + 1)}
                      disabled={isLoading}
                      className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.lineId)}
                    disabled={isLoading}
                    className="text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="border-t border-gray-200 pt-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-lg font-semibold text-primary">Total</span>
          <span className="text-xl font-bold text-primary">{formattedTotal}</span>
        </div>

        <button
          className="w-full px-6 py-4 text-base font-medium text-white bg-primary hover:bg-primary-light transition-colors"
          onClick={() => {
            // Navigate to checkout - you'll need to implement this
            window.location.href = cart.id
              ? `/checkout?cart=${cart.id}`
              : '/'
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}
