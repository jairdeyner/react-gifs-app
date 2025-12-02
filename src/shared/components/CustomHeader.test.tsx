import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import CustomHeader from './CustomHeader';

describe('CustomHeader', () => {
  const title = 'Hello App';

  test('should render the title correctly', () => {
    render(<CustomHeader title={title} />);

    expect(screen.getByText(title, { selector: 'h1' })).toBeDefined();
  });

  test('should render the description when provided', () => {
    const description = 'Welcome to my App';

    render(<CustomHeader title={title} description={description} />);

    expect(screen.getByText(description, { selector: 'p' })).toBeDefined();
  });

  test('should not render the description when not provided', () => {
    const { container } = render(<CustomHeader title={title} />);

    expect(container.querySelector('p')).toBeNull();
  });
});
