import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import VisibilityController from './VisibilityController8';

describe('VisibilityController8', () => {
  it('renders without crashing', () => {
    render(<VisibilityController />);
    expect(screen.getByText(/Visible message/i)).toBeInTheDocument();
  });

  it('renders first ToggleableText with isVisible=true showing text', () => {
    render(<VisibilityController />);
    expect(screen.getByText(/Visible message: isVisible=\{true\}/i)).toBeInTheDocument();
  });

  it('renders second ToggleableText with isVisible=false (renders nothing)', () => {
    render(<VisibilityController />);
    expect(screen.queryByText(/Hidden message: isVisible=\{false\}/i)).not.toBeInTheDocument();
  });

  it('renders explanatory text about visibility', () => {
    render(<VisibilityController />);
    expect(screen.getByText(/The second/i)).toBeInTheDocument();
    expect(screen.getByText(/renders nothing/i)).toBeInTheDocument();
  });

  it('renders two ToggleableText components', () => {
    const { container } = render(<VisibilityController />);
    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs.length).toBeGreaterThanOrEqual(2);
  });

  it('applies space-y-2 class to container', () => {
    const { container } = render(<VisibilityController />);
    expect(container.firstChild).toHaveClass('space-y-2');
  });
});


