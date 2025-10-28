import type { ProductName } from './products';

export type Product = {
  price: number;
  bonusText: string;
  bonuses?: BonusRule[];
};

export type ProductData = Record<ProductName, Product>;

export type ProductQuantities = Record<ProductName, number>;

export type BonusRule = {
  requiredQuantity: number;
  bonusProduct: ProductName;
  bonusQuantity: number;
};
