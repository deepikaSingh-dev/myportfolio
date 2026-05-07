import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the Vercel Speed Insights component
jest.mock('@vercel/speed-insights/react', () => ({
  SpeedInsights: () => null
}), { virtual: true });

test('renders portfolio with name', () => {
  const { container } = render(<App />);
  const nameElement = container.querySelector('.hero h1');
  expect(nameElement).toBeInTheDocument();
  expect(nameElement.textContent).toContain('Deepika');
});
