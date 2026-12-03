import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ButtonContainer from './ButtonContainer5';

describe('ButtonContainer5', () => {
  it('renders all three action buttons', () => {
    render(<ButtonContainer />);
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Learn More' })).toBeInTheDocument();
  });

  it('renders disabled button', () => {
    render(<ButtonContainer />);
    expect(screen.getByRole('button', { name: 'Disabled State' })).toBeDisabled();
  });

  it('renders descriptive text about console logging', () => {
    render(<ButtonContainer />);
    expect(screen.getByText(/Open Browser DevTools Console/i)).toBeInTheDocument();
  });

  it('renders buttons with correct variants', () => {
    const { container } = render(<ButtonContainer />);
    const submitBtn = screen.getByRole('button', { name: 'Submit' });
    const cancelBtn = screen.getByRole('button', { name: 'Cancel' });
    const learnBtn = screen.getByRole('button', { name: 'Learn More' });
    
    expect(submitBtn).toHaveClass('bg-emerald-600');
    expect(cancelBtn).toHaveClass('bg-rose-600');
    expect(learnBtn).toHaveClass('bg-blue-600');
  });

  it('renders correctly without crashing', () => {
    const { container } = render(<ButtonContainer />);
    expect(container).toBeInTheDocument();
  });

  it('renders proper flexbox layout', () => {
    const { container } = render(<ButtonContainer />);
    const flexContainer = container.querySelector('.flex');
    expect(flexContainer).toHaveClass('flex-wrap', 'gap-3');
  });
});


