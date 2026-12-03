import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProfileCard from './ProfileCard4';

describe('ProfileCard4', () => {
  it('renders user card with all provided props', () => {
    render(<ProfileCard name="John Doe" age={28} occupation="Engineer" />);
    expect(screen.getByText(/John Doe/)).toBeInTheDocument();
    expect(screen.getByText(/Age 28/)).toBeInTheDocument();
    expect(screen.getByText(/Engineer/)).toBeInTheDocument();
  });

  it('displays occupation label correctly', () => {
    render(<ProfileCard name="Alice" age={30} occupation="Designer" />);
    expect(screen.getByText(/Occupation:/)).toBeInTheDocument();
    expect(screen.getByText(/Designer/)).toBeInTheDocument();
  });

  it('renders as article element', () => {
    const { container } = render(<ProfileCard name="Bob" age={25} occupation="Developer" />);
    expect(container.querySelector('article')).toBeInTheDocument();
  });

  it('renders age badge with correct styling', () => {
    const { container } = render(<ProfileCard name="Charlie" age={35} occupation="Manager" />);
    const badge = container.querySelector('.bg-blue-100');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent('Age 35');
  });

  it('renders with different age values', () => {
    const { rerender } = render(<ProfileCard name="User1" age={20} occupation="Job1" />);
    expect(screen.getByText(/Age 20/)).toBeInTheDocument();
    
    rerender(<ProfileCard name="User2" age={40} occupation="Job2" />);
    expect(screen.getByText(/Age 40/)).toBeInTheDocument();
  });
});


