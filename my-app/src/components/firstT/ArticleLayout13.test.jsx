import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ArticleLayout from './ArticleLayout13';

describe('ArticleLayout13', () => {
  it('renders with title prop', () => {
    render(<ArticleLayout title="Test Article" content="Test content" />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Test Article');
  });

  it('renders with default author', () => {
    render(<ArticleLayout title="Title" content="Content" />);
    expect(screen.getByText(/Web Engineering Course/)).toBeInTheDocument();
  });

  it('renders with custom author', () => {
    render(<ArticleLayout title="Title" content="Content" author="John Doe" />);
    expect(screen.getByText(/John Doe/)).toBeInTheDocument();
  });

  it('renders content in article body', () => {
    render(<ArticleLayout title="Title" content="Article content here" />);
    expect(screen.getByText('Article content here')).toBeInTheDocument();
  });

  it('renders header element', () => {
    const { container } = render(<ArticleLayout title="Title" content="Content" />);
    expect(container.querySelector('header')).toBeInTheDocument();
  });

  it('renders footer element', () => {
    const { container } = render(<ArticleLayout title="Title" content="Content" />);
    expect(container.querySelector('footer')).toBeInTheDocument();
  });

  it('renders footer with fragment note', () => {
    render(<ArticleLayout title="Title" content="Content" />);
    expect(screen.getByText(/zero extra wrapper/i)).toBeInTheDocument();
  });

  it('renders with blue header styling', () => {
    const { container } = render(<ArticleLayout title="Title" content="Content" />);
    const header = container.querySelector('header');
    expect(header).toHaveClass('bg-blue-50', 'border-blue-100');
  });

  it('renders with white content area', () => {
    const { container } = render(<ArticleLayout title="Title" content="Content" />);
    const contentDiv = container.querySelector('div.bg-white');
    expect(contentDiv).toBeInTheDocument();
  });

  it('renders with correct content styling', () => {
    const { container } = render(<ArticleLayout title="Title" content="Content" />);
    const contentDiv = container.querySelector('.bg-white');
    expect(contentDiv).toHaveClass('text-slate-700', 'text-sm', 'leading-relaxed');
  });

  it('renders with gray footer styling', () => {
    const { container } = render(<ArticleLayout title="Title" content="Content" />);
    const footer = container.querySelector('footer');
    expect(footer).toHaveClass('bg-slate-50', 'border-slate-200');
  });

  it('author appears below title in header', () => {
    const { container } = render(<ArticleLayout title="Article" content="Content" author="Jane Smith" />);
    const title = screen.getByRole('heading', { level: 3 });
    const author = screen.getByText(/Jane Smith/);
    
    const header = container.querySelector('header');
    expect(header).toContainElement(title);
    expect(header).toContainElement(author);
  });

  it('renders with different content', () => {
    const { rerender } = render(<ArticleLayout title="Title1" content="Content1" />);
    expect(screen.getByText('Content1')).toBeInTheDocument();
    
    rerender(<ArticleLayout title="Title2" content="Content2" />);
    expect(screen.getByText('Content2')).toBeInTheDocument();
  });
});


