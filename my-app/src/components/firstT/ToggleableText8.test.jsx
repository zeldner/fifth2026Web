import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ToggleableText from './ToggleableText8';

describe('ToggleableText8', () => {
  it('renders text when isVisible is true', () => {
    render(<ToggleableText text="Visible Text" isVisible={true} />);
    expect(screen.getByText('Visible Text')).toBeInTheDocument();
  });

  it('renders nothing when isVisible is false', () => {
    render(<ToggleableText text="Hidden Text" isVisible={false} />);
    expect(screen.queryByText('Hidden Text')).not.toBeInTheDocument();
  });

  it('defaults to hidden when isVisible prop not provided', () => {
    render(<ToggleableText text="Default Hidden" />);
    expect(screen.queryByText('Default Hidden')).not.toBeInTheDocument();
  });

  it('renders with correct styling when visible', () => {
    const { container } = render(<ToggleableText text="Styled" isVisible={true} />);
    const banner = container.querySelector('p');
    expect(banner).toHaveClass('bg-amber-50', 'border-amber-200', 'text-amber-900');
  });

  it('renders paragraph element when visible', () => {
    const { container } = render(<ToggleableText text="Text" isVisible={true} />);
    expect(container.querySelector('p')).toBeInTheDocument();
  });

  it('shows no paragraph when isVisible is false', () => {
    const { container } = render(<ToggleableText text="Text" isVisible={false} />);
    expect(container.querySelector('p')).not.toBeInTheDocument();
  });

  it('updates visibility when prop changes', () => {
    const { rerender } = render(<ToggleableText text="Message" isVisible={false} />);
    expect(screen.queryByText('Message')).not.toBeInTheDocument();
    
    rerender(<ToggleableText text="Message" isVisible={true} />);
    expect(screen.getByText('Message')).toBeInTheDocument();
  });

  it('renders with truthy value as true', () => {
    render(<ToggleableText text="Truthy" isVisible={1} />);
    expect(screen.getByText('Truthy')).toBeInTheDocument();
  });

  it('renders with empty string as false', () => {
    render(<ToggleableText text="String" isVisible="" />);
    expect(screen.queryByText('String')).not.toBeInTheDocument();
  });

  it('maintains min height container', () => {
    const { container } = render(<ToggleableText text="Text" isVisible={false} />);
    expect(container.firstChild).toHaveClass('min-h-6');
  });
});


