import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import GreetingJS3 from './GreetingJS3';

describe('GreetingJS3', () => {
  it('renders with default name and coursesCount when no props provided', () => {
    render(<GreetingJS3 />);
    expect(screen.getByText(/GUEST/)).toBeInTheDocument();
    expect(screen.getByText(/Enrolled courses:/)).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('renders with provided name in uppercase', () => {
    render(<GreetingJS3 name="john" />);
    expect(screen.getByText(/JOHN/)).toBeInTheDocument();
  });

  it('displays coursesCount and shows "Active Semester" when coursesCount > 0', () => {
    render(<GreetingJS3 name="Alice" coursesCount={3} />);
    expect(screen.getByText(/Enrolled courses:/)).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText(/Active Semester/)).toBeInTheDocument();
  });

  it('shows "No Courses Yet" when coursesCount is 0', () => {
    render(<GreetingJS3 name="Bob" coursesCount={0} />);
    expect(screen.getByText(/No Courses Yet/)).toBeInTheDocument();
  });

  it('applies correct styling classes', () => {
    const { container } = render(<GreetingJS3 />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('bg-emerald-50', 'border-emerald-200');
  });

  it('renders with both props provided', () => {
    render(<GreetingJS3 name="charlie" coursesCount={5} />);
    expect(screen.getByText(/CHARLIE/)).toBeInTheDocument();
    expect(screen.getByText(/Enrolled courses:/)).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText(/Active Semester/)).toBeInTheDocument();
  });
});


