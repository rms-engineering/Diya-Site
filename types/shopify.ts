export interface ShopifyProduct {
  id: string
  handle: string
  title: string
  description: string
  priceRange: {
    minVariantPrice: {
      amount: string
      currencyCode: string
    }
  }
  images: {
    edges: Array<{
      node: {
        id: string
        url: string
        altText: string | null
        width: number
        height: number
      }
    }>
  }
  variants: {
    edges: Array<{
      node: {
        id: string
        title: string
        price: {
          amount: string
          currencyCode: string
        }
        availableForSale: boolean
      }
    }>
  }
}

export interface CartItem {
  lineId: string
  variantId: string
  productId: string
  title: string
  price: string
  quantity: number
  image?: string
  handle: string
}

export interface Cart {
  id?: string
  items: CartItem[]
  totalQuantity: number
  totalPrice: string
}

export interface ShopifyCartLine {
  id: string
  quantity: number
  merchandise: {
    id: string
    title: string
    price: {
      amount: string
      currencyCode: string
    }
    product: {
      id: string
      title: string
      handle: string
      images: {
        edges: Array<{
          node: {
            url: string
            altText: string | null
          }
        }>
      }
    }
  }
}
