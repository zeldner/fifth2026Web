import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LabeledInput from './LabeledInput7';

describe('LabeledInput7', () => {
  it('renders input field', () => {
    render(<LabeledInput label="Email" />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders label with correct text', () => {
    render(<LabeledInput label="Username" />);
    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
  });

  it('connects label to input via htmlFor/id', () => {
    render(<LabeledInput label="Password" />);
    const label = screen.getByText(/Password/i);
    const input = screen.getByRole('textbox');
    expect(label).toHaveAttribute('for', input.id);
  });

  it('uses provided id prop', () => {
    render(<LabeledInput label="Email" id="custom-id" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('id', 'custom-id');
  });

  it('generates id from label when id not provided', () => {
    render(<LabeledInput label="Full Name" />);
    const input = screen.getByRole('textbox');
    expect(input.id).toBe('field-full-name');
  });

  it('defaults to text input type', () => {
    render(<LabeledInput label="Text Field" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text');
  });

  it('applies correct type attribute', () => {
    render(<LabeledInput label="Email Field" type="email" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
  });

  it('applies placeholder with label text', () => {
    render(<LabeledInput label="Username" />);
    expect(screen.getByPlaceholderText(/Enter username/i)).toBeInTheDocument();
  });

  it('forwards rest props to input element', () => {
    render(<LabeledInput label="Test" required autoComplete="email" data-testid="custom" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('required');
    expect(input).toHaveAttribute('autocomplete', 'email');
    expect(input).toHaveAttribute('data-testid', 'custom');
  });

  it('renders with correct styling classes on label', () => {
    const { container } = render(<LabeledInput label="Test" />);
    const label = container.querySelector('label');
    expect(label).toHaveClass('block', 'text-xs', 'font-bold', 'uppercase');
  });

  it('renders with correct styling classes on input', () => {
    const { container } = render(<LabeledInput label="Test" />);
    const input = container.querySelector('input');
    expect(input).toHaveClass('border', 'border-slate-300', 'rounded-lg', 'focus:ring-blue-500');
  });
});


