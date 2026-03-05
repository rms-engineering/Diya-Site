import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getProductByHandle } from '@/lib/shopify/products'
import ProductAddToCart from '@/components/ProductAddToCart'

interface ProductPageProps {
  params: {
    handle: string
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  let product

  try {
    product = await getProductByHandle(params.handle)
  } catch (error) {
    notFound()
  }

  const images = product.images.edges.map((edge) => edge.node)
  const mainImage = images[0]
  const price = parseFloat(product.priceRange.minVariantPrice.amount)
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: product.priceRange.minVariantPrice.currencyCode,
  }).format(price)

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {mainImage && (
              <div className="relative aspect-square w-full overflow-hidden bg-accent rounded-lg">
                <Image
                  src={mainImage.url}
                  alt={mainImage.altText || product.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.slice(1, 5).map((image) => (
                  <div
                    key={image.id}
                    className="relative aspect-square w-full overflow-hidden bg-accent rounded-lg"
                  >
                    <Image
                      src={image.url}
                      alt={image.altText || product.title}
                      fill
                      sizes="(max-width: 1024px) 25vw, 12.5vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
              {product.title}
            </h1>

            <div className="mb-6">
              <span className="text-2xl md:text-3xl font-semibold text-primary">
                {formattedPrice}
              </span>
            </div>

            <div className="mb-8">
              <h2 className="text-lg font-semibold text-primary mb-2">Description</h2>
              <p className="text-base text-gray-700 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            <div className="mt-auto">
              <ProductAddToCart product={product} />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
