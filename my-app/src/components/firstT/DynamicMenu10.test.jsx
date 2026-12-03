import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DynamicMenu from './DynamicMenu10';

describe('DynamicMenu10', () => {
  it('renders nav element with correct aria-label', () => {
    render(<DynamicMenu items={[]} />);
    expect(screen.getByRole('navigation')).toHaveAttribute('aria-label', 'Example Navigation');
  });

  it('renders empty navigation with no items', () => {
    const { container } = render(<DynamicMenu items={[]} />);
    const listItems = container.querySelectorAll('li');
    expect(listItems.length).toBe(0);
  });

  it('renders menu items from items array', () => {
    const items = [
      { id: 1, label: 'Home', path: '/' },
      { id: 2, label: 'About', path: '/about' },
    ];
    render(<DynamicMenu items={items} />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
  });

  it('highlights active link with aria-current="page"', () => {
    const items = [
      { id: 1, label: 'Home', path: '/' },
      { id: 2, label: 'About', path: '/about' },
    ];
    render(<DynamicMenu items={items} activePath="/" />);
    const homeLink = screen.getByText('Home').closest('a');
    expect(homeLink).toHaveAttribute('aria-current', 'page');
  });

  it('does not set aria-current for inactive links', () => {
    const items = [
      { id: 1, label: 'Home', path: '/' },
      { id: 2, label: 'About', path: '/about' },
    ];
    render(<DynamicMenu items={items} activePath="/" />);
    const aboutLink = screen.getByText('About').closest('a');
    expect(aboutLink).not.toHaveAttribute('aria-current');
  });

  it('applies active styling to active link', () => {
    const items = [
      { id: 1, label: 'Home', path: '/' },
      { id: 2, label: 'About', path: '/about' },
    ];
    const { container } = render(<DynamicMenu items={items} activePath="/" />);
    const homeLink = screen.getByText('Home').closest('a');
    expect(homeLink).toHaveClass('bg-blue-600', 'text-white');
  });

  it('applies inactive styling to inactive link', () => {
    const items = [
      { id: 1, label: 'Home', path: '/' },
      { id: 2, label: 'About', path: '/about' },
    ];
    const { container } = render(<DynamicMenu items={items} activePath="/" />);
    const aboutLink = screen.getByText('About').closest('a');
    expect(aboutLink).toHaveClass('text-slate-300');
  });

  it('defaults activePath to "/"', () => {
    const items = [
      { id: 1, label: 'Home', path: '/' },
    ];
    render(<DynamicMenu items={items} />);
    const homeLink = screen.getByText('Home').closest('a');
    expect(homeLink).toHaveAttribute('aria-current', 'page');
  });

  it('renders all menu items with correct href', () => {
    const items = [
      { id: 1, label: 'Home', path: '/home' },
      { id: 2, label: 'Products', path: '/products' },
      { id: 3, label: 'Contact', path: '/contact' },
    ];
    render(<DynamicMenu items={items} />);
    expect(screen.getByText('Home').closest('a')).toHaveAttribute('href', '/home');
    expect(screen.getByText('Products').closest('a')).toHaveAttribute('href', '/products');
    expect(screen.getByText('Contact').closest('a')).toHaveAttribute('href', '/contact');
  });

  it('renders unordered list', () => {
    const items = [{ id: 1, label: 'Link', path: '/' }];
    const { container } = render(<DynamicMenu items={items} />);
    expect(container.querySelector('ul')).toBeInTheDocument();
  });

  it('applies nav styling classes', () => {
    const { container } = render(<DynamicMenu items={[]} />);
    const nav = container.querySelector('nav');
    expect(nav).toHaveClass('bg-slate-900', 'rounded-xl', 'shadow-xs');
  });

  it('applies ul flexbox classes', () => {
    const items = [{ id: 1, label: 'Link', path: '/' }];
    const { container } = render(<DynamicMenu items={items} />);
    const ul = container.querySelector('ul');
    expect(ul).toHaveClass('flex', 'flex-wrap', 'gap-2', 'justify-center');
  });
});


