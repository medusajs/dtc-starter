import {
  createInstantSearchAdapter,
  parseSearchParams,
  type InstantSearchRequest,
  type MedusaSdkLike,
  type SearchClient,
} from "@medusajs/instantsearch-adapter"

import { sdk } from "@lib/config"

export const PRODUCT_INDEX_NAME = "product"

/**
 * The currencies the product index holds prices in, one field set each. Keep
 * in sync with `PRICE_CURRENCIES` in the backend's `src/search/product.ts`.
 */
export const SEARCH_PRICE_CURRENCIES = ["eur", "usd"]

export type PriceField =
  | "min_price"
  | "max_price"
  | "original_price"
  | "on_sale"

/**
 * The indexed currency to read prices in for a region. A region whose currency
 * the index doesn't hold falls back to the first one, so the listing still
 * shows a price rather than none.
 */
export const indexedCurrency = (currencyCode: string) => {
  const code = currencyCode.toLowerCase()
  return SEARCH_PRICE_CURRENCIES.includes(code)
    ? code
    : SEARCH_PRICE_CURRENCIES[0]
}

export const priceAttribute = (field: PriceField, currencyCode: string) =>
  `${field}_${indexedCurrency(currencyCode)}`

/**
 * Shared by the navbar search drawer and the store listing. An empty query
 * searches rather than short-circuiting, which is what the listing needs to
 * show every product before anything is refined.
 */
const { searchClient: adapter } = createInstantSearchAdapter({
  sdk: sdk as unknown as MedusaSdkLike,
  path: "/store/search",
  additionalSearchParameters: {
    search_options: {
      match_strategy: "last",
    },
  },
  // Range widgets read `facets_stats`, which the adapter only produces for
  // fields listed here. The price fields are declared with a `stats` facet on
  // the index, which is what makes the stats available at all.
  numericAttributes: SEARCH_PRICE_CURRENCIES.flatMap((currency) => [
    `min_price_${currency}`,
    `max_price_${currency}`,
  ]),
})

export const OPTION_VALUES_ATTRIBUTE = "option_values"

// InstantSearch sees a single disjunctive facet. Split it by option title
// so Size:S or Size:M can still be combined with Color:Red.
function groupOptions(request: InstantSearchRequest): InstantSearchRequest {
  const params = parseSearchParams(request.params)
  const { facetFilters } = params
  if (!Array.isArray(facetFilters)) {
    return request
  }

  const grouped: (string | string[])[] = []
  for (const filter of facetFilters) {
    if (
      !Array.isArray(filter) ||
      !filter.every((value) => value.startsWith(OPTION_VALUES_ATTRIBUTE + ":"))
    ) {
      grouped.push(filter)
      continue
    }

    const groups = new Map<string, string[]>()
    for (const value of filter) {
      const title = value.split(":", 2)[1]
      const values = groups.get(title) ?? []
      values.push(value)
      groups.set(title, values)
    }
    grouped.push(...groups.values())
  }

  return { ...request, params: { ...params, facetFilters: grouped } }
}

export const searchClient: SearchClient = {
  ...adapter,
  search: (requests) => adapter.search(requests.map(groupOptions)),
  searchForFacetValues: (requests) =>
    adapter.searchForFacetValues(requests.map(groupOptions)),
}
