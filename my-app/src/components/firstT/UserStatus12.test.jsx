import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import UserStatus from './UserStatus12';

describe('UserStatus12', () => {
  it('renders with default username "Anonymous"', () => {
    render(<UserStatus />);
    expect(screen.getByText('Anonymous')).toBeInTheDocument();
  });

  it('renders with provided username', () => {
    render(<UserStatus username="Alice" />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
  });

  it('renders ONLINE status when isOnline is true', () => {
    render(<UserStatus username="Bob" isOnline={true} />);
    expect(screen.getByText('ONLINE')).toBeInTheDocument();
  });

  it('renders OFFLINE status when isOnline is false', () => {
    render(<UserStatus username="Charlie" isOnline={false} />);
    expect(screen.getByText('OFFLINE')).toBeInTheDocument();
  });

  it('defaults to OFFLINE when isOnline not provided', () => {
    render(<UserStatus username="Dave" />);
    expect(screen.getByText('OFFLINE')).toBeInTheDocument();
  });

  it('shows available to chat message when online', () => {
    render(<UserStatus username="Eve" isOnline={true} />);
    expect(screen.getByText(/Available to chat/)).toBeInTheDocument();
  });

  it('does not show chat message when offline', () => {
    render(<UserStatus username="Frank" isOnline={false} />);
    expect(screen.queryByText(/Available to chat/)).not.toBeInTheDocument();
  });

  it('applies green status dot styling when online', () => {
    const { container } = render(<UserStatus username="Grace" isOnline={true} />);
    const dot = container.querySelector('.bg-emerald-500');
    expect(dot).toBeInTheDocument();
  });

  it('applies red status dot styling when offline', () => {
    const { container } = render(<UserStatus username="Henry" isOnline={false} />);
    const dot = container.querySelector('.bg-rose-500');
    expect(dot).toBeInTheDocument();
  });

  it('applies green badge styling when online', () => {
    const { container } = render(<UserStatus username="Iris" isOnline={true} />);
    const badge = screen.getByText('ONLINE');
    expect(badge).toHaveClass('bg-emerald-100', 'text-emerald-800');
  });

  it('applies red badge styling when offline', () => {
    const { container } = render(<UserStatus username="Jack" isOnline={false} />);
    const badge = screen.getByText('OFFLINE');
    expect(badge).toHaveClass('bg-rose-100', 'text-rose-800');
  });

  it('renders with inline-flex layout', () => {
    const { container } = render(<UserStatus username="Kate" />);
    expect(container.firstChild).toHaveClass('inline-flex');
  });

  it('renders with correct spacing', () => {
    const { container } = render(<UserStatus username="Leo" />);
    expect(container.firstChild).toHaveClass('gap-2.5');
  });

  it('renders border and shadow styling', () => {
    const { container } = render(<UserStatus username="Mia" />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('border', 'border-slate-200', 'shadow-xs');
  });

  it('renders status dot with aria-hidden', () => {
    const { container } = render(<UserStatus username="Noah" isOnline={true} />);
    const dot = container.querySelector('[aria-hidden="true"]');
    expect(dot).toBeInTheDocument();
  });
});


