import { useState } from 'react';
import ProductInput from './components/ProductInput';
import Summary from './components/Summary';
import { calculateTotals, calculateTotalPrice, calculateBonuses, createInitialQuantityObject } from './utils/bonuses';
import { type ProductQuantities } from './types';
import { PRODUCT_DATA, ProductName } from './products';

const App = () => {
  const initialQuantity = createInitialQuantityObject(PRODUCT_DATA);
  const [quantity, setQuantity] = useState<ProductQuantities>(initialQuantity);

  const handleChange = (product: ProductName, value: number) => {
    setQuantity((prev) => ({ ...prev, [product]: value }));
  };

  // Can consider future proofing this with useMemo in case the list of products grows significantly
  // Decided to pass PRODUCT_DATA instead of using it directly in bonuses.ts as in the future we might get this from an API
  const bonusProducts = calculateBonuses(quantity, PRODUCT_DATA);
  const totalProducts = calculateTotals(quantity, PRODUCT_DATA);
  const totalPrice = calculateTotalPrice(quantity, PRODUCT_DATA);

  return (
    <div className="p-6">
      <h1>UP! offers the following products:</h1>

      {Object.values(ProductName).map((productName) => (
        <ProductInput
          key={productName}
          label={productName}
          value={quantity[productName]}
          product={PRODUCT_DATA[productName]}
          onChange={(val) => handleChange(productName, val)}
        />
      ))}
      <Summary totalProducts={totalProducts} bonusProducts={bonusProducts} totalPrice={totalPrice} />
    </div>
  );
};

export default App;
