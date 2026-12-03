import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SortedCourseList from './SortedCourseList15';

describe('SortedCourseList15', () => {
  it('renders with default title', () => {
    render(<SortedCourseList courses={[]} />);
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent('Sorted Course Catalog (Immutable Clone)');
  });

  it('renders with custom title', () => {
    render(<SortedCourseList title="My Courses" courses={[]} />);
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent('My Courses');
  });

  it('renders empty list when no courses provided', () => {
    const { container } = render(<SortedCourseList courses={[]} />);
    const listItems = container.querySelectorAll('li');
    expect(listItems.length).toBe(0);
  });

  it('renders with default empty courses array', () => {
    const { container } = render(<SortedCourseList />);
    const listItems = container.querySelectorAll('li');
    expect(listItems.length).toBe(0);
  });

  it('renders courses sorted by code', () => {
    const courses = [
      { code: 'CS301', name: 'Advanced Java', credits: 3 },
      { code: 'CS101', name: 'Intro to CS', credits: 3 },
      { code: 'CS201', name: 'Data Structures', credits: 4 },
    ];
    render(<SortedCourseList courses={courses} />);
    const courseElements = screen.getAllByRole('listitem');
    expect(courseElements[0]).toHaveTextContent('CS101');
    expect(courseElements[1]).toHaveTextContent('CS201');
    expect(courseElements[2]).toHaveTextContent('CS301');
  });

  it('renders course code in correct format', () => {
    const courses = [{ code: 'CS101', name: 'Intro to CS', credits: 3 }];
    render(<SortedCourseList courses={courses} />);
    expect(screen.getByText('CS101')).toBeInTheDocument();
  });

  it('renders course name', () => {
    const courses = [{ code: 'CS101', name: 'Introduction to Computer Science', credits: 3 }];
    render(<SortedCourseList courses={courses} />);
    expect(screen.getByText('Introduction to Computer Science')).toBeInTheDocument();
  });

  it('renders course credits', () => {
    const courses = [{ code: 'CS101', name: 'Intro', credits: 4 }];
    render(<SortedCourseList courses={courses} />);
    expect(screen.getByText('4 pts')).toBeInTheDocument();
  });

  it('renders all three courses with all details', () => {
    const courses = [
      { code: 'CS101', name: 'Intro to CS', credits: 3 },
      { code: 'CS102', name: 'Programming I', credits: 4 },
      { code: 'CS201', name: 'Data Structures', credits: 4 },
    ];
    render(<SortedCourseList courses={courses} />);
    expect(screen.getByText('CS101')).toBeInTheDocument();
    expect(screen.getByText('CS102')).toBeInTheDocument();
    expect(screen.getByText('CS201')).toBeInTheDocument();
    expect(screen.getByText('Intro to CS')).toBeInTheDocument();
    expect(screen.getByText('Programming I')).toBeInTheDocument();
    expect(screen.getByText('Data Structures')).toBeInTheDocument();
  });

  it('applies white background and border styling', () => {
    const { container } = render(<SortedCourseList courses={[]} />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('bg-white', 'border', 'border-slate-200');
  });

  it('renders unordered list', () => {
    const courses = [{ code: 'CS101', name: 'Intro', credits: 3 }];
    const { container } = render(<SortedCourseList courses={courses} />);
    expect(container.querySelector('ul')).toBeInTheDocument();
  });

  it('applies code styling classes', () => {
    const courses = [{ code: 'CS101', name: 'Intro', credits: 3 }];
    const { container } = render(<SortedCourseList courses={courses} />);
    const code = screen.getByText('CS101');
    expect(code).toHaveClass('font-mono', 'font-bold', 'text-blue-700');
  });

  it('renders with dividers between courses', () => {
    const courses = [
      { code: 'CS101', name: 'First', credits: 3 },
      { code: 'CS102', name: 'Second', credits: 3 },
    ];
    const { container } = render(<SortedCourseList courses={courses} />);
    const list = container.querySelector('ul');
    expect(list).toHaveClass('divide-y', 'divide-slate-100');
  });

  it('maintains order after multiple renders', () => {
    const courses = [
      { code: 'Z101', name: 'Last', credits: 3 },
      { code: 'A101', name: 'First', credits: 3 },
      { code: 'M101', name: 'Middle', credits: 3 },
    ];
    const { rerender } = render(<SortedCourseList courses={courses} />);
    let courseElements = screen.getAllByRole('listitem');
    expect(courseElements[0]).toHaveTextContent('A101');
    
    rerender(<SortedCourseList courses={courses} />);
    courseElements = screen.getAllByRole('listitem');
    expect(courseElements[0]).toHaveTextContent('A101');
  });

  it('shows sort note badge', () => {
    render(<SortedCourseList courses={[]} />);
    expect(screen.getByText('[...courses].sort()')).toBeInTheDocument();
  });
});


