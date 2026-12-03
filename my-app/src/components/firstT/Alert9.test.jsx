import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Alert from './Alert9';

describe('Alert9', () => {
  it('renders success alert', () => {
    render(<Alert type="success" message="Success message" />);
    expect(screen.getByText(/success:/i)).toBeInTheDocument();
    expect(screen.getByText('Success message')).toBeInTheDocument();
  });

  it('renders warning alert', () => {
    render(<Alert type="warning" message="Warning message" />);
    expect(screen.getByText(/warning:/i)).toBeInTheDocument();
    expect(screen.getByText('Warning message')).toBeInTheDocument();
  });

  it('renders error alert', () => {
    render(<Alert type="error" message="Error message" />);
    expect(screen.getByText(/error:/i)).toBeInTheDocument();
    expect(screen.getByText('Error message')).toBeInTheDocument();
  });

  it('renders info alert by default', () => {
    render(<Alert message="Info message" />);
    expect(screen.getByText(/info:/i)).toBeInTheDocument();
    expect(screen.getByText('Info message')).toBeInTheDocument();
  });

  it('applies success styling classes', () => {
    const { container } = render(<Alert type="success" message="Test" />);
    const alert = container.firstChild;
    expect(alert).toHaveClass('bg-emerald-50', 'border-emerald-500', 'text-emerald-900');
  });

  it('applies warning styling classes', () => {
    const { container } = render(<Alert type="warning" message="Test" />);
    const alert = container.firstChild;
    expect(alert).toHaveClass('bg-amber-50', 'border-amber-500', 'text-amber-900');
  });

  it('applies error styling classes', () => {
    const { container } = render(<Alert type="error" message="Test" />);
    const alert = container.firstChild;
    expect(alert).toHaveClass('bg-rose-50', 'border-rose-500', 'text-rose-900');
  });

  it('applies info styling classes', () => {
    const { container } = render(<Alert type="info" message="Test" />);
    const alert = container.firstChild;
    expect(alert).toHaveClass('bg-blue-50', 'border-blue-500', 'text-blue-900');
  });

  it('defaults to info styling for unknown type', () => {
    const { container } = render(<Alert type="unknown" message="Test" />);
    const alert = container.firstChild;
    expect(alert).toHaveClass('bg-blue-50');
  });

  it('renders with role="alert" for accessibility', () => {
    const { container } = render(<Alert type="success" message="Test" />);
    expect(container.querySelector('[role="alert"]')).toBeInTheDocument();
  });

  it('renders border-left styling', () => {
    const { container } = render(<Alert type="success" message="Test" />);
    const alert = container.firstChild;
    expect(alert).toHaveClass('border-l-4');
  });

  it('renders type label in uppercase', () => {
    render(<Alert type="warning" message="Test" />);
    const typeLabel = screen.getByText(/warning:/i);
    expect(typeLabel).toHaveClass('uppercase');
  });
});


