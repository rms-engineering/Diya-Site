import { getShopifyClient } from './client'
import { GET_ALL_PRODUCTS, GET_PRODUCT_BY_HANDLE } from './queries'
import type { ShopifyProduct } from '@/types/shopify'

export async function getAllProducts(first: number = 20) {
  const shopifyClient = getShopifyClient()
  if (!shopifyClient) return []

  try {
    const data = await shopifyClient.request<{
      products: {
        edges: Array<{
          node: ShopifyProduct
        }>
      }
    }>(GET_ALL_PRODUCTS, {
      first,
    })

    return data.products.edges.map((edge) => edge.node)
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

export async function getProductByHandle(handle: string) {
  const shopifyClient = getShopifyClient()
  if (!shopifyClient) {
    throw new Error('Shopify env vars are not configured')
  }

  try {
    const data = await shopifyClient.request<{
      product: ShopifyProduct | null
    }>(GET_PRODUCT_BY_HANDLE, {
      handle,
    })

    if (!data.product) {
      throw new Error(`Product with handle "${handle}" not found`)
    }

    return data.product
  } catch (error) {
    console.error(`Error fetching product ${handle}:`, error)
    throw error
  }
}
