import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import AlertContainer from './AlertContainer9';

describe('AlertContainer9', () => {
  it('renders all four alert variants', () => {
    render(<AlertContainer />);
    expect(screen.getByText(/success:/i)).toBeInTheDocument();
    expect(screen.getByText(/warning:/i)).toBeInTheDocument();
    expect(screen.getByText(/error:/i)).toBeInTheDocument();
    expect(screen.getByText(/info:/i)).toBeInTheDocument();
  });

  it('renders success message correctly', () => {
    render(<AlertContainer />);
    expect(screen.getByText(/Operation completed successfully/)).toBeInTheDocument();
  });

  it('renders warning message correctly', () => {
    render(<AlertContainer />);
    expect(screen.getByText(/Please back up your database/)).toBeInTheDocument();
  });

  it('renders error message correctly', () => {
    render(<AlertContainer />);
    expect(screen.getByText(/Failed to connect to authentication server/)).toBeInTheDocument();
  });

  it('renders default info message', () => {
    render(<AlertContainer />);
    expect(screen.getByText(/Default fallback variant/)).toBeInTheDocument();
  });

  it('renders four alerts total', () => {
    const { container } = render(<AlertContainer />);
    const alerts = container.querySelectorAll('[role="alert"]');
    expect(alerts.length).toBe(4);
  });

  it('applies space-y-2.5 layout class', () => {
    const { container } = render(<AlertContainer />);
    expect(container.firstChild).toHaveClass('space-y-2.5');
  });

  it('renders alerts with correct styling', () => {
    const { container } = render(<AlertContainer />);
    const alerts = container.querySelectorAll('[role="alert"]');
    alerts.forEach((alert) => {
      expect(alert).toHaveClass('border-l-4', 'rounded-r-lg', 'shadow-xs');
    });
  });
});


