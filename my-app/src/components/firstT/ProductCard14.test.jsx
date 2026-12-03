import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductCard from './ProductCard14';

describe('ProductCard14', () => {
  it('renders guard clause fallback when product is null', () => {
    render(<ProductCard product={null} />);
    expect(screen.getByText(/No product data provided/)).toBeInTheDocument();
  });

  it('renders guard clause fallback when product is undefined', () => {
    render(<ProductCard />);
    expect(screen.getByText(/No product data provided/)).toBeInTheDocument();
  });

  it('renders product name', () => {
    const product = { name: 'Laptop', price: 999.99, inStock: true };
    render(<ProductCard product={product} />);
    expect(screen.getByText('Laptop')).toBeInTheDocument();
  });

  it('renders formatted price', () => {
    const product = { name: 'Phone', price: 599.5, inStock: true };
    render(<ProductCard product={product} />);
    expect(screen.getByText(/\$599\.50/)).toBeInTheDocument();
  });

  it('renders "In Stock" badge when inStock is true', () => {
    const product = { name: 'Item', price: 100, inStock: true };
    render(<ProductCard product={product} />);
    expect(screen.getByText('In Stock')).toBeInTheDocument();
  });

  it('renders "Sold Out" badge when inStock is false', () => {
    const product = { name: 'Item', price: 100, inStock: false };
    render(<ProductCard product={product} />);
    expect(screen.getByText('Sold Out')).toBeInTheDocument();
  });

  it('defaults inStock to true when not provided', () => {
    const product = { name: 'Item', price: 50 };
    render(<ProductCard product={product} />);
    expect(screen.getByText('In Stock')).toBeInTheDocument();
  });

  it('renders category when provided', () => {
    const product = { name: 'Item', price: 50, category: 'Electronics', inStock: true };
    render(<ProductCard product={product} />);
    expect(screen.getByText('Electronics')).toBeInTheDocument();
  });

  it('defaults category to "General" when not provided', () => {
    const product = { name: 'Item', price: 50, inStock: true };
    render(<ProductCard product={product} />);
    expect(screen.getByText('General')).toBeInTheDocument();
  });

  it('applies green styling to "In Stock" badge', () => {
    const product = { name: 'Item', price: 50, inStock: true };
    const { container } = render(<ProductCard product={product} />);
    const badge = screen.getByText('In Stock');
    expect(badge).toHaveClass('bg-emerald-100', 'text-emerald-800');
  });

  it('applies gray styling to "Sold Out" badge', () => {
    const product = { name: 'Item', price: 50, inStock: false };
    const { container } = render(<ProductCard product={product} />);
    const badge = screen.getByText('Sold Out');
    expect(badge).toHaveClass('bg-slate-200', 'text-slate-600');
  });

  it('renders with product card styling', () => {
    const product = { name: 'Item', price: 50, inStock: true };
    const { container } = render(<ProductCard product={product} />);
    const card = container.firstChild;
    expect(card).toHaveClass('border', 'border-slate-200', 'rounded-xl', 'bg-white', 'shadow-xs');
  });

  it('renders category badge with correct styling', () => {
    const product = { name: 'Item', price: 50, category: 'Books', inStock: true };
    const { container } = render(<ProductCard product={product} />);
    const categoryBadge = screen.getByText('Books');
    expect(categoryBadge).toHaveClass('bg-slate-100', 'text-slate-700');
  });

  it('renders with w-64 width constraint', () => {
    const product = { name: 'Item', price: 50, inStock: true };
    const { container } = render(<ProductCard product={product} />);
    expect(container.firstChild).toHaveClass('w-64');
  });

  it('renders fallback card with correct styling', () => {
    const { container } = render(<ProductCard product={null} />);
    const card = container.firstChild;
    expect(card).toHaveClass('border-rose-200', 'bg-rose-50', 'text-rose-700');
  });

  it('renders price as number with two decimals', () => {
    const product = { name: 'Item', price: 99, inStock: true };
    render(<ProductCard product={product} />);
    expect(screen.getByText(/\$99\.00/)).toBeInTheDocument();
  });
});


