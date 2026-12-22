export type ProductSize = "S" | "M" | "L" | "XL";

export interface CatalogProduct {
  readonly name: string;
  readonly handle: string;
}

export interface CartSelection {
  readonly product: CatalogProduct;
  readonly size: ProductSize;
  readonly expectedQuantity: number;
}
