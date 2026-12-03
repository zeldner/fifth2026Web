import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import UserList from './UserList4';

describe('UserList4', () => {
  it('renders empty state when no users provided', () => {
    render(<UserList users={[]} />);
    expect(screen.getByText(/No users available to display/)).toBeInTheDocument();
  });

  it('renders empty state with default empty array', () => {
    render(<UserList />);
    expect(screen.getByText(/No users available to display/)).toBeInTheDocument();
  });

  it('renders grid with user cards', () => {
    const users = [
      { id: 1, name: 'Alice', age: 25, occupation: 'Engineer' },
      { id: 2, name: 'Bob', age: 30, occupation: 'Designer' },
    ];
    render(<UserList users={users} />);
    expect(screen.getByText(/Alice/)).toBeInTheDocument();
    expect(screen.getByText(/Bob/)).toBeInTheDocument();
  });

  it('renders all user cards with correct data', () => {
    const users = [
      { id: 1, name: 'John', age: 28, occupation: 'Developer' },
      { id: 2, name: 'Jane', age: 32, occupation: 'Manager' },
      { id: 3, name: 'Jack', age: 26, occupation: 'Analyst' },
    ];
    render(<UserList users={users} />);
    expect(screen.getByText(/John/)).toBeInTheDocument();
    expect(screen.getByText(/Jane/)).toBeInTheDocument();
    expect(screen.getByText(/Jack/)).toBeInTheDocument();
  });

  it('renders grid container with correct classes', () => {
    const users = [{ id: 1, name: 'Test', age: 25, occupation: 'Job' }];
    const { container } = render(<UserList users={users} />);
    const grid = container.querySelector('.grid');
    expect(grid).toHaveClass('grid-cols-1', 'sm:grid-cols-3', 'gap-3');
  });

  it('uses user id as key when available', () => {
    const users = [
      { id: 'user-1', name: 'Alice', age: 25, occupation: 'Engineer' },
      { id: 'user-2', name: 'Bob', age: 30, occupation: 'Designer' },
    ];
    const { container } = render(<UserList users={users} />);
    const articles = container.querySelectorAll('article');
    expect(articles.length).toBe(2);
  });

  it('falls back to name as key when id is missing', () => {
    const users = [
      { name: 'Alice', age: 25, occupation: 'Engineer' },
      { name: 'Bob', age: 30, occupation: 'Designer' },
    ];
    const { container } = render(<UserList users={users} />);
    const articles = container.querySelectorAll('article');
    expect(articles.length).toBe(2);
  });
});


