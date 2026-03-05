import { getAllProducts } from '@/lib/shopify/products'
import ProductCard from '@/components/ProductCard'

export default async function HomePage() {
  const hasShopifyEnv =
    !!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN &&
    !!process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN
  const products = await getAllProducts(12)

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Premium Products
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl">
            Discover our curated collection of premium quality products
          </p>
        </div>

        {!hasShopifyEnv && (
          <div className="mb-8 rounded-lg border border-gray-200 bg-accent-light p-4 md:p-6">
            <p className="text-sm md:text-base text-gray-700">
              Shopify isn’t connected yet. I created a <code className="font-mono">.env.local</code> file—paste your
              Store domain + Storefront token there, then restart the dev server to load products.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found.</p>
          </div>
        )}
      </div>
    </main>
  )
}
