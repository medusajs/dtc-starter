import type { CartSelection } from "../models/product.model";
import { sweatpants } from "../data/products";

type CartSelectionOverrides = Partial<Pick<CartSelection, "product" | "size">>;

export function createCartSelection(overrides: CartSelectionOverrides = {}): CartSelection {
  return {
    product: overrides.product ?? sweatpants,
    size: overrides.size ?? "M",
    expectedQuantity: 1,
  };
}
