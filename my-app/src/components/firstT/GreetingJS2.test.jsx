import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import GreetingJS from './GreetingJS2';

describe('GreetingJS2', () => {
  it('renders with provided name and role props', () => {
    render(<GreetingJS name="John Doe" role="Developer" />);
    expect(screen.getByText(/John Doe/)).toBeInTheDocument();
    expect(screen.getByText(/Developer/)).toBeInTheDocument();
  });

  it('displays welcome message', () => {
    render(<GreetingJS name="Alice" role="Designer" />);
    expect(screen.getByText(/Welcome/)).toBeInTheDocument();
    expect(screen.getByText('Alice')).toBeInTheDocument();
  });

  it('shows role label correctly', () => {
    render(<GreetingJS name="Bob" role="Engineer" />);
    expect(screen.getByText(/Role passed via props:/)).toBeInTheDocument();
    expect(screen.getByText(/Engineer/)).toBeInTheDocument();
  });

  it('renders correctly with different names', () => {
    const { rerender } = render(<GreetingJS name="Person1" role="Role1" />);
    expect(screen.getByText(/Person1/)).toBeInTheDocument();
    
    rerender(<GreetingJS name="Person2" role="Role2" />);
    expect(screen.getByText(/Person2/)).toBeInTheDocument();
  });
});


