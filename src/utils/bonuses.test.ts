import { describe, it, expect } from 'vitest';
import { createInitialQuantityObject, calculateBonuses, calculateTotals, calculateTotalPrice } from '../utils/bonuses';
import { PRODUCT_DATA, ProductName } from '../products';
import type { ProductData, ProductQuantities } from '../types';

describe('Bonus helpers', () => {
  it('createInitialQuantityObject returns all keys with 0', () => {
    const quantities = createInitialQuantityObject(PRODUCT_DATA);

    Object.keys(PRODUCT_DATA).forEach((key) => {
      expect(quantities[key as keyof ProductQuantities]).toBe(0);
    });
  });

  it('calculateBonuses applies bonuses correctly', () => {
    const counts: ProductQuantities = {
      [ProductName.BasicCheck]: 20,
      [ProductName.AdvancedCheck]: 10,
      [ProductName.StatusPage]: 1,
    };

    const bonuses = calculateBonuses(counts, PRODUCT_DATA);

    expect(bonuses[ProductName.BasicCheck]).toBe(1);
    expect(bonuses[ProductName.AdvancedCheck]).toBe(3);
    expect(bonuses[ProductName.StatusPage]).toBe(1);
  });

  it('calculateTotals sums purchased + bonuses correctly', () => {
    const counts: ProductQuantities = {
      [ProductName.BasicCheck]: 10,
      [ProductName.AdvancedCheck]: 10,
      [ProductName.StatusPage]: 1,
    };

    const totals = calculateTotals(counts, PRODUCT_DATA);

    expect(totals[ProductName.BasicCheck]).toBe(11);
    expect(totals[ProductName.AdvancedCheck]).toBe(12);
    expect(totals[ProductName.StatusPage]).toBe(1 + 1);
  });

  it('calculateTotalPrice sums price correctly', () => {
    const counts: ProductQuantities = {
      [ProductName.BasicCheck]: 10,
      [ProductName.AdvancedCheck]: 5,
      [ProductName.StatusPage]: 2,
    };

    const price = calculateTotalPrice(counts, PRODUCT_DATA);

    expect(price).toBe(40);
  });

  it('helpers support extra product keys added', () => {
    const extraProductData: ProductData = {
      ...PRODUCT_DATA,
      //@ts-expect-error - just for test purposes
      'Security Check': {
        price: 100,
        bonuses: [
          { requiredQuantity: 1, bonusProduct: ProductName.BasicCheck, bonusQuantity: 1 },
          { requiredQuantity: 1, bonusProduct: ProductName.AdvancedCheck, bonusQuantity: 1 },
          { requiredQuantity: 1, bonusProduct: ProductName.StatusPage, bonusQuantity: 1 },
        ],
        bonusText: 'Every 1 Security Check gives 1 of each other product',
      },
    };

    const counts: ProductQuantities = {
      ...Object.fromEntries(Object.keys(extraProductData).map((k) => [k, 0])),
      //@ts-expect-error - just for test purposes
      'Security Check': 1,
    };

    const bonuses = calculateBonuses(counts, extraProductData);

    expect(bonuses['Basic Check']).toBe(1);
    expect(bonuses['Advanced Check']).toBe(1);
    expect(bonuses['Status Page']).toBe(1);
    //@ts-expect-error - just for test purposes
    expect(bonuses['Security Check']).toBe(0);

    const totals = calculateTotals(counts, extraProductData);
    //@ts-expect-error - just for test purposes
    expect(totals['Security Check']).toBe(1);
    expect(totals['Basic Check']).toBe(1);
    expect(totals['Advanced Check']).toBe(1);
    expect(totals['Status Page']).toBe(1);

    const totalPrice = calculateTotalPrice(totals, extraProductData);
    expect(totalPrice).toBe(113);
  });

  it('does not give bonuses if purchased quantity < requiredQuantity', () => {
    const counts: ProductQuantities = {
      [ProductName.BasicCheck]: 9,
      [ProductName.AdvancedCheck]: 5,
      [ProductName.StatusPage]: 0,
    };

    const bonuses = calculateBonuses(counts, PRODUCT_DATA);

    expect(bonuses[ProductName.BasicCheck]).toBe(0);
    expect(bonuses[ProductName.AdvancedCheck]).toBe(0);
    expect(bonuses[ProductName.StatusPage]).toBe(0);
  });
});
