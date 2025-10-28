import { PRODUCT_DATA, ProductName } from '../products';
import type { ProductQuantities } from '../types';

type SummaryProps = {
  totalProducts: ProductQuantities;
  bonusProducts: ProductQuantities;
  totalPrice: number;
};

const Summary = ({ totalProducts, bonusProducts, totalPrice }: SummaryProps) => {
  return (
    <div className="w-250">
      <h2 className="pb-6 pt-6">Summary</h2>
      <div className="grid grid-cols-5 gap-4 font-semibold border-b border-gray-300 pb-2 mb-2">
        <div>Product Name</div>
        <div className="text-center">Purchased</div>
        <div className="text-center">Cost</div>
        <div className="text-center">Bonus</div>
        <div className="text-center">Total</div>
      </div>

      {Object.values(ProductName).map((product) => {
        const purchased = totalProducts[product] - bonusProducts[product];
        const bonus = bonusProducts[product];
        const total = totalProducts[product];
        const cost = purchased * PRODUCT_DATA[product].price;

        return (
          <div key={product} className="grid grid-cols-5 gap-4 border-b border-gray-200 py-1 items-center">
            <div>{product}</div>
            <div data-testid={`${product}-purchased-quantity`} className="text-center">
              {purchased}
            </div>
            <div data-testid={`${product}-cost`} className="text-center">
              {`$${cost}`}
            </div>
            <div data-testid={`${product}-bonus-quantity`} className="text-center text-green-600">
              {bonus}
            </div>
            <div data-testid={`${product}-total-quantity`} className="text-center font-semibold">
              {total}
            </div>
          </div>
        );
      })}
      <p className="text-lg font-bold mt-4">
        Total Price: <span className="text-green-600">${totalPrice}</span>
      </p>
    </div>
  );
};

export default Summary;
