import { GraphQLClient } from 'graphql-request'

export function getShopifyClient(): GraphQLClient | null {
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN

  if (!domain || !token) return null

  const endpoint = `https://${domain}/api/2024-01/graphql.json`

  return new GraphQLClient(endpoint, {
    headers: {
      'X-Shopify-Storefront-Access-Token': token,
      'Content-Type': 'application/json',
    },
  })
}
