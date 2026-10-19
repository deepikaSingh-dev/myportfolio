import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio', () => {
  render(<App />);
  const tagElement = screen.getByText(/Available for opportunities/i);
  expect(tagElement).toBeInTheDocument();
});
