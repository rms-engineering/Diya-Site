'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'
import type { ShopifyProduct } from '@/types/shopify'

interface ProductCardProps {
  product: ShopifyProduct
  className?: string
}

export default function ProductCard({ product, className = '' }: ProductCardProps) {
  const { addItem, isLoading } = useCart()

  const image = product.images.edges[0]?.node
  const variant = product.variants.edges[0]?.node
  const price = parseFloat(product.priceRange.minVariantPrice.amount)
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: product.priceRange.minVariantPrice.currencyCode,
  }).format(price)

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!variant || !variant.availableForSale) return

    try {
      await addItem(variant.id, 1)
    } catch (error) {
      console.error('Failed to add item to cart:', error)
    }
  }

  return (
    <div className={`group relative flex flex-col ${className}`}>
      <Link href={`/products/${product.handle}`} className="flex flex-col flex-1">
        <div className="relative aspect-square w-full overflow-hidden bg-accent mb-4">
          {image ? (
            <Image
              src={image.url}
              alt={image.altText || product.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              priority={false}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>

        <div className="flex flex-col flex-1">
          <h3 className="text-base md:text-lg font-medium text-primary mb-2 line-clamp-2">
            {product.title}
          </h3>

          <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-1">
            {product.description}
          </p>

          <div className="flex items-center justify-between mt-auto">
            <span className="text-lg font-semibold text-primary">{formattedPrice}</span>

            <button
              onClick={handleAddToCart}
              disabled={!variant?.availableForSale || isLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-light disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
              aria-label={`Add ${product.title} to cart`}
            >
              {isLoading ? 'Adding...' : variant?.availableForSale ? 'Add to Cart' : 'Sold Out'}
            </button>
          </div>
        </div>
      </Link>
    </div>
  )
}
