import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ActionButton from './ActionButton5';

describe('ActionButton5', () => {
  it('renders button with text prop', () => {
    render(<ActionButton text="Click Me" />);
    expect(screen.getByRole('button')).toHaveTextContent('Click Me');
  });

  it('applies primary variant styling by default', () => {
    const { container } = render(<ActionButton text="Submit" />);
    const button = container.querySelector('button');
    expect(button).toHaveClass('bg-blue-600', 'hover:bg-blue-700');
  });

  it('applies success variant styling', () => {
    const { container } = render(<ActionButton text="Confirm" variant="success" />);
    const button = container.querySelector('button');
    expect(button).toHaveClass('bg-emerald-600', 'hover:bg-emerald-700');
  });

  it('applies danger variant styling', () => {
    const { container } = render(<ActionButton text="Delete" variant="danger" />);
    const button = container.querySelector('button');
    expect(button).toHaveClass('bg-rose-600', 'hover:bg-rose-700');
  });

  it('calls onClick callback when clicked', () => {
    const handleClick = vi.fn();
    render(<ActionButton text="Test" onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('applies disabled styling when disabled prop is true', () => {
    const { container } = render(<ActionButton text="Disabled" disabled />);
    const button = container.querySelector('button');
    expect(button).toHaveClass('disabled:opacity-50');
    expect(button).toBeDisabled();
  });

  it('does not call onClick when disabled', () => {
    const handleClick = vi.fn();
    render(<ActionButton text="Disabled" disabled onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('sets type attribute correctly', () => {
    const { container } = render(<ActionButton text="Submit" type="submit" />);
    expect(container.querySelector('button')).toHaveAttribute('type', 'submit');
  });

  it('defaults to button type', () => {
    const { container } = render(<ActionButton text="Click" />);
    expect(container.querySelector('button')).toHaveAttribute('type', 'button');
  });

  it('forwards rest props to button element', () => {
    const { container } = render(
      <ActionButton text="Test" aria-label="Test Button" data-testid="custom" />
    );
    const button = container.querySelector('button');
    expect(button).toHaveAttribute('aria-label', 'Test Button');
    expect(button).toHaveAttribute('data-testid', 'custom');
  });

  it('applies primary styling for unknown variant', () => {
    const { container } = render(<ActionButton text="Unknown" variant="unknown" />);
    const button = container.querySelector('button');
    expect(button).toHaveClass('bg-blue-600');
  });
});


