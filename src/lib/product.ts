import 'server-only';
import { gql } from '@shopify/hydrogen';
import { getStorefrontClient } from '@/lib/storefront';

const SANA_LYMPH_QUERY = gql(`
  query SanaLymph($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    products(first: 1, query: "title:SanaLymph") {
      nodes {
        title
        preorder: metafield(namespace: "custom", key: "preorder") { value }
        releaseDate: metafield(namespace: "custom", key: "release_date") { value }
        images(first: 1) { nodes { url } }
        variants(first: 1) {
          nodes {
            id
            quantityAvailable
            availableForSale
            price { amount }
          }
        }
        sellingPlanGroups(first: 5) {
          nodes {
            sellingPlans(first: 5) {
              nodes {
                id
                priceAdjustments {
                  adjustmentValue {
                    ... on SellingPlanPercentagePriceAdjustment { adjustmentPercentage }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`);

/** Serializable product data handed from the server to ProductProvider. */
export type ProductData = {
  productId: string | null;
  productTitle: string | null;
  image: string | null;
  unitPrice: number | null;
  quantityAvailable: number | null;
  availableForSale: boolean;
  isPreOrder: boolean;
  releaseDate: string | null;
  sellingPlans: { id: string; discountPct: number }[];
};

export async function getProductData(): Promise<ProductData> {
  const storefront = await getStorefrontClient();
  const { data } = await storefront.graphql(SANA_LYMPH_QUERY);
  const node = data?.products.nodes[0];
  const variant = node?.variants.nodes[0];
  return {
    productId: variant?.id ?? null,
    productTitle: node?.title ?? null,
    image: node?.images.nodes[0]?.url ?? null,
    unitPrice: variant ? Number(variant.price.amount) : null,
    quantityAvailable: variant?.quantityAvailable ?? null,
    availableForSale: variant?.availableForSale ?? false,
    isPreOrder: node?.preorder?.value === 'true',
    releaseDate: node?.releaseDate?.value ?? null,
    sellingPlans: (node?.sellingPlanGroups.nodes ?? []).flatMap((group) =>
      group.sellingPlans.nodes.flatMap((plan) => {
        const value = plan.priceAdjustments[0]?.adjustmentValue;
        return value && 'adjustmentPercentage' in value
          ? [{ id: plan.id, discountPct: value.adjustmentPercentage }]
          : [];
      }),
    ),
  };
}
