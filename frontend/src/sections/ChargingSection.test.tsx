import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ChargingSection from './ChargingSection';
import { fetchChargingWindow } from '../api/charging';

vi.mock('../api/charging', () => ({
  fetchChargingWindow: vi.fn(),
}));

const mockedFetchChargingWindow = vi.mocked(fetchChargingWindow);

describe('ChargingSection', () => {
  beforeEach(() => {
    mockedFetchChargingWindow.mockReset();
  });

  it('submits the selected duration and displays the returned charging window', async () => {
    mockedFetchChargingWindow.mockResolvedValueOnce({
      start: '2026-07-04T10:00:00.000Z',
      end: '2026-07-04T12:00:00.000Z',
      averageCleanPercent: 78.4,
    });

    render(<ChargingSection />);

    const input = screen.getByLabelText(/długość okna/i);
    fireEvent.change(input, { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /oblicz/i }));

    await waitFor(() => expect(mockedFetchChargingWindow).toHaveBeenCalledWith(2));
    expect(await screen.findByText(/Start:/i)).toBeInTheDocument();
    expect(screen.getByText(/Koniec:/i)).toBeInTheDocument();
    expect(screen.getByText(/Czysta energia:/i)).toBeInTheDocument();
    expect(screen.getByText(/78\.4%/i)).toBeInTheDocument();
  });
});
