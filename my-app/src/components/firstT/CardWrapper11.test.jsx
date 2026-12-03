import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import CardWrapper from './CardWrapper11';

describe('CardWrapper11', () => {
  it('renders with title prop', () => {
    render(<CardWrapper title="Test Card" />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Test Card');
  });

  it('renders children inside card', () => {
    render(<CardWrapper title="Card"><p>Child content</p></CardWrapper>);
    expect(screen.getByText('Child content')).toBeInTheDocument();
  });

  it('renders subtitle when provided', () => {
    render(<CardWrapper title="Title" subtitle="Subtitle text" />);
    expect(screen.getByText('Subtitle text')).toBeInTheDocument();
  });

  it('does not render subtitle when not provided', () => {
    render(<CardWrapper title="Title" />);
    expect(screen.queryByText(/Subtitle/)).not.toBeInTheDocument();
  });

  it('renders footer when provided', () => {
    render(<CardWrapper title="Title" footer="Footer text" />);
    expect(screen.getByText('Footer text')).toBeInTheDocument();
  });

  it('does not render footer when not provided', () => {
    render(<CardWrapper title="Title" />);
    expect(screen.queryByText(/Footer/)).not.toBeInTheDocument();
  });

  it('renders section element', () => {
    const { container } = render(<CardWrapper title="Test" />);
    expect(container.querySelector('section')).toBeInTheDocument();
  });

  it('renders header element', () => {
    const { container } = render(<CardWrapper title="Test" />);
    expect(container.querySelector('header')).toBeInTheDocument();
  });

  it('renders footer element when footer prop provided', () => {
    const { container } = render(<CardWrapper title="Test" footer="Text" />);
    expect(container.querySelector('footer')).toBeInTheDocument();
  });

  it('applies correct styling classes to section', () => {
    const { container } = render(<CardWrapper title="Test" />);
    const section = container.querySelector('section');
    expect(section).toHaveClass('border', 'border-slate-200', 'rounded-xl', 'bg-white', 'shadow-xs');
  });

  it('renders multiple children', () => {
    render(
      <CardWrapper title="Multi">
        <p>First</p>
        <p>Second</p>
        <p>Third</p>
      </CardWrapper>
    );
    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();
    expect(screen.getByText('Third')).toBeInTheDocument();
  });

  it('renders with header, content, and footer sections', () => {
    const { container } = render(
      <CardWrapper title="Complete" subtitle="Sub" footer="Foot">
        Content
      </CardWrapper>
    );
    expect(container.querySelector('header')).toBeInTheDocument();
    expect(container.querySelector('footer')).toBeInTheDocument();
  });
});


