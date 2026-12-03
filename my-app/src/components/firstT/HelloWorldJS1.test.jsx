import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import HelloWorldJS from './HelloWorldJS1';

describe('HelloWorldJS1', () => {
  it('renders without crashing', () => {
    render(<HelloWorldJS />);
    expect(screen.getByText(/Hello World from React 19!/i)).toBeInTheDocument();
  });

  it('renders heading with correct text', () => {
    render(<HelloWorldJS />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Hello World from React 19!');
  });

  it('renders descriptive paragraph', () => {
    render(<HelloWorldJS />);
    expect(screen.getByText(/Rendered by a clean functional component/i)).toBeInTheDocument();
  });

  it('applies correct CSS classes for styling', () => {
    const { container } = render(<HelloWorldJS />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('p-4', 'rounded-lg', 'bg-blue-50', 'border', 'border-blue-200');
  });
});


