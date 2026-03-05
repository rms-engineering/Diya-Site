'use client'

import { useState } from 'react'
import { useCart } from '@/contexts/CartContext'
import type { ShopifyProduct } from '@/types/shopify'

interface ProductAddToCartProps {
  product: ShopifyProduct
}

export default function ProductAddToCart({ product }: ProductAddToCartProps) {
  const { addItem, isLoading } = useCart()
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants.edges[0]?.node.id || ''
  )
  const [quantity, setQuantity] = useState(1)

  const variants = product.variants.edges.map((edge) => edge.node)
  const selectedVariant = variants.find((v) => v.id === selectedVariantId)
  const isAvailable = selectedVariant?.availableForSale ?? false

  const handleAddToCart = async () => {
    if (!selectedVariantId || !isAvailable) return

    try {
      await addItem(selectedVariantId, quantity)
      // Reset quantity after adding
      setQuantity(1)
    } catch (error) {
      console.error('Failed to add item to cart:', error)
    }
  }

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta))
  }

  return (
    <div className="space-y-6">
      {/* Variant Selection */}
      {variants.length > 1 && (
        <div>
          <label className="block text-sm font-medium text-primary mb-2">
            Select Variant
          </label>
          <select
            value={selectedVariantId}
            onChange={(e) => setSelectedVariantId(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {variants.map((variant) => (
              <option key={variant.id} value={variant.id}>
                {variant.title} -{' '}
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: variant.price.currencyCode,
                }).format(parseFloat(variant.price.amount))}
                {!variant.availableForSale && ' (Sold Out)'}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Quantity Selector */}
      <div>
        <label className="block text-sm font-medium text-primary mb-2">
          Quantity
        </label>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleQuantityChange(-1)}
            disabled={quantity <= 1}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="text-lg font-medium w-12 text-center">{quantity}</span>
          <button
            type="button"
            onClick={() => handleQuantityChange(1)}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={!isAvailable || isLoading}
        className="w-full px-6 py-4 text-base font-medium text-white bg-primary hover:bg-primary-light disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
      >
        {isLoading
          ? 'Adding...'
          : isAvailable
            ? 'Add to Cart'
            : 'Sold Out'}
      </button>
    </div>
  )
}
