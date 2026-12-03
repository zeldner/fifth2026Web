import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ItemListContainer from './ItemListContainer6';

describe('ItemListContainer6', () => {
  it('renders without crashing', () => {
    render(<ItemListContainer />);
    expect(screen.getByText(/Fresh Market Items/i)).toBeInTheDocument();
  });

  it('renders with correct title', () => {
    render(<ItemListContainer />);
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent('Fresh Market Items');
  });

  it('renders all fruit items', () => {
    render(<ItemListContainer />);
    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('Banana')).toBeInTheDocument();
    expect(screen.getByText('Cherry')).toBeInTheDocument();
    expect(screen.getByText('Date')).toBeInTheDocument();
  });

  it('renders fruit items in list form', () => {
    const { container } = render(<ItemListContainer />);
    const listItems = container.querySelectorAll('li');
    expect(listItems.length).toBe(4);
  });

  it('composes ItemList component correctly', () => {
    render(<ItemListContainer />);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });
});


