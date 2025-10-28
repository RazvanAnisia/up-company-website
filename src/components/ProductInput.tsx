import React, { useState } from 'react';
import type { Product } from '../types';
import type { ProductName } from '../products';

type ProductInputProps = {
  label: ProductName;
  product: Product;
  value: number;
  onChange: (value: number) => void;
};

const MAX_LIMIT = 999_999_999_999; // Number.MAX_SAFE_INTEGER has more digits but seems unrealistic we would reach those quantities

const ProductInput = ({ label, product, value, onChange }: ProductInputProps) => {
  const { price, bonusText } = product;
  const [isInputEmpty, setIsInputEmpty] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    if (val === '') {
      setIsInputEmpty(true);
      onChange(0);
      return;
    }

    // Making sure the value is purely numeric and does contain decimals
    if (/^\d+$/.test(val)) {
      const numericVal = parseInt(val, 10);
      if (numericVal > MAX_LIMIT) {
        return;
      }
      setIsInputEmpty(false);
      onChange(numericVal);
    }
  };

  return (
    <div className="grid grid-cols-7  p-1 gap-1  items-center">
      <div>
        <span className="font-bold">${price} </span>
        <label className="col-span-1" htmlFor={`${label}-input`}>
          {label}
        </label>
      </div>
      <input
        type="number"
        id={`${label}-input`}
        min={0}
        step={1}
        max={MAX_LIMIT}
        value={isInputEmpty ? '' : value}
        onChange={handleInputChange}
        className="border rounded p-1 w-35"
      />
      <span className="col-span-4">{bonusText}</span>
    </div>
  );
};

export default ProductInput;
