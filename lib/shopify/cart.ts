import { getShopifyClient } from './client'
import {
  CREATE_CART,
  ADD_TO_CART,
  GET_CART,
  UPDATE_CART_LINES,
  REMOVE_FROM_CART,
} from './queries'
import type { Cart, CartItem, ShopifyCartLine } from '@/types/shopify'

function transformCartLines(lines: { edges: Array<{ node: ShopifyCartLine }> }): CartItem[] {
  return lines.edges.map(({ node }) => ({
    lineId: node.id,
    variantId: node.merchandise.id,
    productId: node.merchandise.product.id,
    title: node.merchandise.product.title,
    price: node.merchandise.price.amount,
    quantity: node.quantity,
    image: node.merchandise.product.images.edges[0]?.node.url,
    handle: node.merchandise.product.handle,
  }))
}

export async function createCart(variantId: string, quantity: number = 1) {
  const shopifyClient = getShopifyClient()
  if (!shopifyClient) throw new Error('Shopify env vars are not configured')

  try {
    const data = await shopifyClient.request<{
      cartCreate: {
        cart: {
          id: string
          checkoutUrl: string
          totalQuantity: number
          cost: {
            totalAmount: {
              amount: string
              currencyCode: string
            }
          }
          lines: {
            edges: Array<{
              node: ShopifyCartLine
            }>
          }
        }
      }
    }>(CREATE_CART, {
      input: {
        lines: [
          {
            merchandiseId: variantId,
            quantity,
          },
        ],
      },
    })

    const cart = data.cartCreate.cart
    return {
      id: cart.id,
      items: transformCartLines(cart.lines),
      totalQuantity: cart.totalQuantity,
      totalPrice: cart.cost.totalAmount.amount,
    } as Cart
  } catch (error) {
    console.error('Error creating cart:', error)
    throw error
  }
}

export async function addToCart(cartId: string, variantId: string, quantity: number = 1) {
  const shopifyClient = getShopifyClient()
  if (!shopifyClient) throw new Error('Shopify env vars are not configured')

  try {
    const data = await shopifyClient.request<{
      cartLinesAdd: {
        cart: {
          id: string
          checkoutUrl: string
          totalQuantity: number
          cost: {
            totalAmount: {
              amount: string
              currencyCode: string
            }
          }
          lines: {
            edges: Array<{
              node: ShopifyCartLine
            }>
          }
        }
      }
    }>(ADD_TO_CART, {
      cartId,
      lines: [
        {
          merchandiseId: variantId,
          quantity,
        },
      ],
    })

    const cart = data.cartLinesAdd.cart
    return {
      id: cart.id,
      items: transformCartLines(cart.lines),
      totalQuantity: cart.totalQuantity,
      totalPrice: cart.cost.totalAmount.amount,
    } as Cart
  } catch (error) {
    console.error('Error adding to cart:', error)
    throw error
  }
}

export async function getCart(cartId: string) {
  const shopifyClient = getShopifyClient()
  if (!shopifyClient) throw new Error('Shopify env vars are not configured')

  try {
    const data = await shopifyClient.request<{
      cart: {
        id: string
        checkoutUrl: string
        totalQuantity: number
        cost: {
          totalAmount: {
            amount: string
            currencyCode: string
          }
        }
        lines: {
          edges: Array<{
            node: ShopifyCartLine
          }>
        }
      } | null
    }>(GET_CART, {
      id: cartId,
    })

    if (!data.cart) {
      return null
    }

    const cart = data.cart
    return {
      id: cart.id,
      items: transformCartLines(cart.lines),
      totalQuantity: cart.totalQuantity,
      totalPrice: cart.cost.totalAmount.amount,
    } as Cart
  } catch (error) {
    console.error('Error fetching cart:', error)
    throw error
  }
}

export async function updateCartLines(
  cartId: string,
  updates: Array<{ id: string; quantity: number }>
) {
  const shopifyClient = getShopifyClient()
  if (!shopifyClient) throw new Error('Shopify env vars are not configured')

  try {
    const data = await shopifyClient.request<{
      cartLinesUpdate: {
        cart: {
          id: string
          checkoutUrl: string
          totalQuantity: number
          cost: {
            totalAmount: {
              amount: string
              currencyCode: string
            }
          }
          lines: {
            edges: Array<{
              node: ShopifyCartLine
            }>
          }
        }
      }
    }>(UPDATE_CART_LINES, {
      cartId,
      lines: updates.map((update) => ({
        id: update.id,
        quantity: update.quantity,
      })),
    })

    const cart = data.cartLinesUpdate.cart
    return {
      id: cart.id,
      items: transformCartLines(cart.lines),
      totalQuantity: cart.totalQuantity,
      totalPrice: cart.cost.totalAmount.amount,
    } as Cart
  } catch (error) {
    console.error('Error updating cart:', error)
    throw error
  }
}

export async function removeFromCart(cartId: string, lineIds: string[]) {
  const shopifyClient = getShopifyClient()
  if (!shopifyClient) throw new Error('Shopify env vars are not configured')

  try {
    const data = await shopifyClient.request<{
      cartLinesRemove: {
        cart: {
          id: string
          checkoutUrl: string
          totalQuantity: number
          cost: {
            totalAmount: {
              amount: string
              currencyCode: string
            }
          }
          lines: {
            edges: Array<{
              node: ShopifyCartLine
            }>
          }
        }
      }
    }>(REMOVE_FROM_CART, {
      cartId,
      lineIds,
    })

    const cart = data.cartLinesRemove.cart
    return {
      id: cart.id,
      items: transformCartLines(cart.lines),
      totalQuantity: cart.totalQuantity,
      totalPrice: cart.cost.totalAmount.amount,
    } as Cart
  } catch (error) {
    console.error('Error removing from cart:', error)
    throw error
  }
}
