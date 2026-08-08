import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Sidebar } from './Sidebar';
import { BASE_LAYERS, HISTORICAL_OVERLAYS } from '../lib/layers';

function renderSidebar(overrides: Partial<Parameters<typeof Sidebar>[0]> = {}) {
  const props = {
    baseLayers: BASE_LAYERS,
    activeBaseId: 'osm',
    onSelectBase: vi.fn(),
    overlays: HISTORICAL_OVERLAYS,
    activeOverlayId: 'nls-osgb-1inch' as string | null,
    onSelectOverlay: vi.fn(),
    opacity: 0.85,
    onOpacityChange: vi.fn(),
    year: 1900,
    minYear: 1850,
    maxYear: 2025,
    onYearChange: vi.fn(),
    onJumpToCoverage: vi.fn(),
    hasCoverage: true,
    ...overrides,
  };
  render(<Sidebar {...props} />);
  return props;
}

describe('Sidebar', () => {
  it('renders the title and the formatted current year', () => {
    renderSidebar();
    expect(
      screen.getByRole('heading', { name: /historical map viewer/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('1900 CE')).toBeInTheDocument();
  });

  it('lists every historical overlay', () => {
    renderSidebar();
    for (const overlay of HISTORICAL_OVERLAYS) {
      expect(screen.getByText(overlay.name)).toBeInTheDocument();
    }
  });

  it('reports overlay selection', async () => {
    const user = userEvent.setup();
    const props = renderSidebar();
    await user.click(screen.getByText('OpenHistoricalMap (world)'));
    expect(props.onSelectOverlay).toHaveBeenCalledWith('ohm-world');
  });

  it('emits year changes from the timeline slider', () => {
    const props = renderSidebar();
    fireEvent.change(screen.getByLabelText('Year'), {
      target: { value: '1894' },
    });
    expect(props.onYearChange).toHaveBeenCalledWith(1894);
  });

  it('offers a jump-to-coverage action when coverage exists', async () => {
    const user = userEvent.setup();
    const props = renderSidebar({ hasCoverage: true });
    await user.click(
      screen.getByRole('button', { name: /jump to coverage area/i }),
    );
    expect(props.onJumpToCoverage).toHaveBeenCalled();
  });
});
