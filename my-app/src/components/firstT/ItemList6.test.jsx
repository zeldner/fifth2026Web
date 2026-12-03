import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ItemList from './ItemList6';

describe('ItemList6', () => {
  it('renders with default title when not provided', () => {
    render(<ItemList items={['item1']} />);
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent('Item List');
  });

  it('renders with custom title', () => {
    render(<ItemList title="Custom Title" items={['item1']} />);
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent('Custom Title');
  });

  it('renders empty state when items array is empty', () => {
    render(<ItemList items={[]} />);
    expect(screen.getByText(/No items in list/)).toBeInTheDocument();
  });

  it('renders empty state with default items array', () => {
    render(<ItemList />);
    expect(screen.getByText(/No items in list/)).toBeInTheDocument();
  });

  it('renders all items as list items', () => {
    const items = ['Apple', 'Banana', 'Cherry'];
    render(<ItemList items={items} />);
    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('Banana')).toBeInTheDocument();
    expect(screen.getByText('Cherry')).toBeInTheDocument();
  });

  it('renders unordered list with correct role', () => {
    render(<ItemList items={['Item 1', 'Item 2']} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders each item as list item', () => {
    const items = ['First', 'Second', 'Third'];
    const { container } = render(<ItemList items={items} />);
    const listItems = container.querySelectorAll('li');
    expect(listItems.length).toBe(3);
  });

  it('applies list styling classes', () => {
    const { container } = render(<ItemList items={['test']} />);
    const list = container.querySelector('ul');
    expect(list).toHaveClass('list-disc', 'list-inside', 'space-y-1');
  });

  it('renders with both custom title and items', () => {
    const items = ['A', 'B', 'C'];
    render(<ItemList title="My List" items={items} />);
    expect(screen.getByRole('heading')).toHaveTextContent('My List');
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
    expect(screen.getByText('C')).toBeInTheDocument();
  });

  it('applies white background and border styling', () => {
    const { container } = render(<ItemList items={['test']} />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('bg-white', 'border', 'border-slate-200');
  });
});


