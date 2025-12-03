import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import SearchBar from './SearchBar';

describe('SearchBar', () => {
  test('should render SearchBar correctly', () => {
    const { container } = render(<SearchBar onQuery={() => {}} />);

    expect(container).toMatchSnapshot();
    expect(screen.getByRole('textbox')).toBeDefined();
    expect(screen.getByRole('button')).toBeDefined();
  });

  test('should call onQuery whith the correct value after 700ms', async () => {
    const onQuery = vi.fn();

    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole('textbox');

    fireEvent.change(input, { target: { value: 'pokemon' } });

    // await new Promise(resolve => setTimeout(resolve, 700));

    await waitFor(() => {
      expect(onQuery).toHaveBeenCalled();
      expect(onQuery).toHaveBeenCalledWith('pokemon');
    });
  });

  test('should call onQuery whith the correct value after 700ms - con FakeTimers', () => {
    vi.useFakeTimers();
    const onQuery = vi.fn();

    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole('textbox');

    fireEvent.change(input, { target: { value: 'pokemon' } });

    // await new Promise(resolve => setTimeout(resolve, 700));

    vi.advanceTimersByTime(701);

    expect(onQuery).toHaveBeenCalled();
    expect(onQuery).toHaveBeenCalledWith('pokemon');

    // usar los timer reales, despues de usar un fakeTimer siguen
    // los faketimers para los siguientes tests
    //vi.useRealTimers();
  });

  test('should call only once with the last value (debounce)', () => {
    // Sin Fake Timer
    /* vi.useRealTimers();
    const onQuery = vi.fn();

    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole('textbox');

    fireEvent.change(input, { target: { value: 't' } });
    fireEvent.change(input, { target: { value: 'te' } });
    fireEvent.change(input, { target: { value: 'tes' } });
    fireEvent.change(input, { target: { value: 'test' } });

    await waitFor(() => {
      expect(onQuery).toHaveBeenCalledTimes(1);
      expect(onQuery).toHaveBeenCalledWith('test');
    }); */

    // con Fake TImer

    const onQuery = vi.fn();

    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole('textbox');

    fireEvent.change(input, { target: { value: 't' } });

    vi.advanceTimersByTime(100);

    expect(onQuery).toHaveBeenCalledTimes(0);

    fireEvent.change(input, { target: { value: 'test' } });

    vi.advanceTimersByTime(701);

    expect(onQuery).toHaveBeenCalledTimes(1);
    expect(onQuery).toHaveBeenCalledWith('test');
  });

  test('should call onQuery when button clicked whith the input value', () => {
    const onQuery = vi.fn();

    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole('textbox');

    fireEvent.change(input, { target: { value: 'test' } });

    const button = screen.getByRole('button');

    fireEvent.click(button);

    expect(onQuery).toHaveBeenCalledTimes(1);
    expect(onQuery).toHaveBeenCalledWith('test');
  });

  test('should the input has the correct placeholder value', () => {
    const value = 'Buscar gif';

    render(<SearchBar placeholder={value} onQuery={() => {}} />);

    expect(screen.getByPlaceholderText(value)).toBeDefined();
  });
});
