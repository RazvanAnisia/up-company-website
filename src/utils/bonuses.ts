import { ProductName } from '../products';
import type { ProductData, ProductQuantities } from '../types';

// We are doing this so we can keep things dynamic based on registered products
// Instead of manually creating the object with the corresponding keys
export const createInitialQuantityObject = (productData: ProductData) =>
  Object.fromEntries(Object.keys(productData).map((key) => [key, 0])) as ProductQuantities;

export const calculateBonuses = (counts: ProductQuantities, productData: ProductData) => {
  const bonuses: ProductQuantities = createInitialQuantityObject(productData);

  Object.entries(productData).forEach(([productKey, productData]) => {
    const productName = productKey as ProductName;
    const purchasedQty = counts[productName];

    if (!productData.bonuses) return;

    productData.bonuses.forEach((rule) => {
      const times = Math.floor(purchasedQty / rule.requiredQuantity);
      if (times > 0) {
        bonuses[rule.bonusProduct] += times * rule.bonusQuantity;
      }
    });
  });

  return bonuses;
};

export const calculateTotals = (counts: ProductQuantities, productData: ProductData) => {
  const bonuses = calculateBonuses(counts, productData);

  const total: ProductQuantities = Object.keys(productData).reduce((acc, product) => {
    const key = product as keyof ProductQuantities;
    acc[key] = (counts[key] || 0) + (bonuses[key] || 0);
    return acc;
  }, {} as ProductQuantities);

  return total;
};

export const calculateTotalPrice = (counts: ProductQuantities, productData: ProductData): number => {
  return Object.entries(counts).reduce((sum, [key, count]) => {
    return sum + count * productData[key as ProductName].price;
  }, 0);
};
