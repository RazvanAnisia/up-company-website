import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { ProductName } from './products';

describe('UP! App', () => {
  beforeEach(() => {
    render(<App />);
  });

  it('renders all product inputs', () => {
    Object.values(ProductName).forEach((product) => {
      expect(screen.getByLabelText(product)).toBeInTheDocument();
    });
  });

  it('allows typing valid numbers in product inputs', async () => {
    const user = userEvent.setup();
    const basicInput = screen.getByLabelText(ProductName.BasicCheck) as HTMLInputElement;

    await user.clear(basicInput);
    await user.type(basicInput, '15');

    expect(basicInput.value).toBe('15');
    expect(screen.getByText(/Total Price/)).toHaveTextContent(`$15`);
  });

  it('prevents entering negative numbers in product inputs', async () => {
    const user = userEvent.setup();
    const basicInput = screen.getByLabelText(ProductName.BasicCheck) as HTMLInputElement;

    await user.clear(basicInput);
    await user.type(basicInput, '-10');

    // Input should ignore negative sign and remain 0
    expect(basicInput.value).toBe('0');
  });

  it('prevents fractional numbers in product inputs', async () => {
    const user = userEvent.setup();
    const advancedInput = screen.getByLabelText(ProductName.AdvancedCheck) as HTMLInputElement;

    await user.clear(advancedInput);
    await user.type(advancedInput, '3.5');

    expect(advancedInput.value).toBe('3');
  });

  it('prevents numbers over max limit in product inputs', async () => {
    const user = userEvent.setup();
    const statusInput = screen.getByLabelText(ProductName.StatusPage) as HTMLInputElement;

    await user.clear(statusInput);
    await user.type(statusInput, '1000000000000');

    const max = 999_999_999_999;
    expect(Number(statusInput.value)).toBeLessThanOrEqual(max);
  });

  it('calculates bonuses correctly', async () => {
    const user = userEvent.setup();
    const basicInput = screen.getByLabelText(ProductName.BasicCheck) as HTMLInputElement;

    await user.clear(basicInput);
    await user.type(basicInput, '10');

    expect(screen.getByTestId('Basic Check-purchased-quantity')).toHaveTextContent('10');
    expect(screen.getByTestId('Advanced Check-bonus-quantity')).toHaveTextContent('1');
  });

  it('calculates complex bonuses correctly', async () => {
    const user = userEvent.setup();

    const basicCheckInput = screen.getByLabelText(ProductName.BasicCheck) as HTMLInputElement;
    await user.clear(basicCheckInput);
    await user.type(basicCheckInput, '2017');

    const advancedCheckInput = screen.getByLabelText(ProductName.AdvancedCheck) as HTMLInputElement;
    await user.clear(advancedCheckInput);
    await user.type(advancedCheckInput, '5601');

    const statusPageInput = screen.getByLabelText(ProductName.StatusPage) as HTMLInputElement;
    await user.clear(statusPageInput);
    await user.type(statusPageInput, '87');

    expect(screen.getByText(/Total Price/)).toHaveTextContent(`$${14089}`);

    expect(screen.getByTestId('Basic Check-purchased-quantity')).toHaveTextContent('2017');
    expect(screen.getByTestId('Basic Check-cost')).toHaveTextContent('$2017');
    expect(screen.getByTestId('Basic Check-bonus-quantity')).toHaveTextContent('87');
    expect(screen.getByTestId('Basic Check-total-quantity')).toHaveTextContent('2104');

    expect(screen.getByTestId('Advanced Check-purchased-quantity')).toHaveTextContent('5601');
    expect(screen.getByTestId('Advanced Check-cost')).toHaveTextContent('$11202');
    expect(screen.getByTestId('Advanced Check-bonus-quantity')).toHaveTextContent('288');
    expect(screen.getByTestId('Advanced Check-total-quantity')).toHaveTextContent('5889');

    expect(screen.getByTestId('Status Page-purchased-quantity')).toHaveTextContent('87');
    expect(screen.getByTestId('Status Page-cost')).toHaveTextContent('$870');
    expect(screen.getByTestId('Status Page-bonus-quantity')).toHaveTextContent('560');
    expect(screen.getByTestId('Status Page-total-quantity')).toHaveTextContent('647');
  });
});
