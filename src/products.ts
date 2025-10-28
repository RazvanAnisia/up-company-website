import type { ProductData } from './types';

export enum ProductName {
  BasicCheck = 'Basic Check',
  AdvancedCheck = 'Advanced Check',
  StatusPage = 'Status Page',
  // New product names can registered here, for example:
  // SecurityCheck = 'Security Check',
}

export const PRODUCT_DATA: ProductData = {
  [ProductName.BasicCheck]: {
    price: 1,
    bonuses: [{ requiredQuantity: 10, bonusProduct: ProductName.AdvancedCheck, bonusQuantity: 1 }],
    bonusText: 'For every 10 you get 1 Advanced Check free',
  },
  [ProductName.AdvancedCheck]: {
    price: 2,
    bonuses: [{ requiredQuantity: 10, bonusProduct: ProductName.StatusPage, bonusQuantity: 1 }],
    bonusText: 'For every 10 you get 1 Status Page free',
  },
  [ProductName.StatusPage]: {
    price: 10,
    bonuses: [
      { requiredQuantity: 1, bonusProduct: ProductName.BasicCheck, bonusQuantity: 1 },
      { requiredQuantity: 1, bonusProduct: ProductName.AdvancedCheck, bonusQuantity: 1 },
    ],
    bonusText: 'For every 1 you get 1 Basic Check & 1 Advanced Check free',
  },
  // New product data can be registered here, for example:
  // [ProductName.SecurityCheck]: {
  //   price: 100,
  //   bonuses: [
  //     { requiredQuantity: 1, bonusProduct: ProductName.BasicCheck, bonusQuantity: 1 },
  //     { requiredQuantity: 1, bonusProduct: ProductName.AdvancedCheck, bonusQuantity: 1 },
  //     { requiredQuantity: 1, bonusProduct: ProductName.StatusPage, bonusQuantity: 1 },
  //   ],
  //   bonusText: 'Every 1 Security Check gives 1 of each other product',
  // },
};
