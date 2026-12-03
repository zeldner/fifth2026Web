import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FormExample from './FormExample7';

describe('FormExample7', () => {
  it('renders form with heading', () => {
    render(<FormExample />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Create Account');
  });

  it('renders form element', () => {
    const { container } = render(<FormExample />);
    expect(container.querySelector('form')).toBeInTheDocument();
  });

  it('renders three labeled input fields', () => {
    render(<FormExample />);
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
  });

  it('renders register submit button', () => {
    render(<FormExample />);
    expect(screen.getByRole('button', { name: /Register/i })).toBeInTheDocument();
  });

  it('renders with Full Name input having name attribute', () => {
    render(<FormExample />);
    expect(screen.getByRole('textbox', { name: /Full Name/i })).toHaveAttribute('name', 'fullName');
  });

  it('renders with Email input having name attribute', () => {
    render(<FormExample />);
    const emailInput = screen.getByLabelText(/Email/i);
    expect(emailInput).toHaveAttribute('name', 'email');
    expect(emailInput).toHaveAttribute('type', 'email');
  });

  it('renders with Password input having name attribute', () => {
    render(<FormExample />);
    const passwordInput = screen.getByLabelText(/Password/i);
    expect(passwordInput).toHaveAttribute('name', 'password');
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('renders with correct input autoComplete attributes', () => {
    render(<FormExample />);
    expect(screen.getByRole('textbox', { name: /Full Name/i })).toHaveAttribute('autocomplete', 'name');
    expect(screen.getByLabelText(/Email/i)).toHaveAttribute('autocomplete', 'email');
    expect(screen.getByLabelText(/Password/i)).toHaveAttribute('autocomplete', 'new-password');
  });

  it('renders with all inputs marked as required', () => {
    render(<FormExample />);
    expect(screen.getByRole('textbox', { name: /Full Name/i })).toHaveAttribute('required');
    expect(screen.getByLabelText(/Email/i)).toHaveAttribute('required');
    expect(screen.getByLabelText(/Password/i)).toHaveAttribute('required');
  });

  it('renders form with correct styling classes', () => {
    const { container } = render(<FormExample />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('bg-white', 'rounded-xl', 'shadow-xs', 'border');
  });

  it('renders button with submit type', () => {
    render(<FormExample />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('submits form without crashing', () => {
    const { container } = render(<FormExample />);
    const form = container.querySelector('form');
    fireEvent.submit(form);
    expect(form).toBeInTheDocument();
  });
});


