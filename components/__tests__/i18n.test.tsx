import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LocaleProvider, useLocale, useT } from '@/lib/i18n';
import { GlassCard } from '@/components/glass/GlassCard';
import { ui } from '@/data/ui';
import { formatTime } from '@/lib/format';

function Probe() {
  const t = useT();
  const { setLocale } = useLocale();
  return (
    <div>
      <span data-testid="label">{t(ui.nav.dashboard)}</span>
      <button onClick={() => setLocale('vi')}>vi</button>
    </div>
  );
}

describe('i18n', () => {
  it('renders EN by default and switches to VI', () => {
    render(
      <LocaleProvider>
        <Probe />
      </LocaleProvider>
    );
    expect(screen.getByTestId('label').textContent).toBe(ui.nav.dashboard.en);
    fireEvent.click(screen.getByText('vi'));
    expect(screen.getByTestId('label').textContent).toBe(ui.nav.dashboard.vi);
  });

  it('persists the chosen locale to localStorage', () => {
    render(
      <LocaleProvider>
        <Probe />
      </LocaleProvider>
    );
    fireEvent.click(screen.getByText('vi'));
    expect(window.localStorage.getItem('locale')).toBe('vi');
  });
});

describe('GlassCard', () => {
  it('renders children with the glass recipe class', () => {
    render(<GlassCard data-testid="card">droplet</GlassCard>);
    const card = screen.getByTestId('card');
    expect(card.className).toContain('glass');
    expect(card.textContent).toBe('droplet');
  });

  it('supports polymorphic rendering', () => {
    render(
      <GlassCard as="a" href="/x" data-testid="link">
        go
      </GlassCard>
    );
    expect(screen.getByTestId('link').tagName).toBe('A');
  });
});

describe('formatTime', () => {
  it('formats seconds as m:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(85)).toBe('1:25');
    expect(formatTime(NaN)).toBe('0:00');
  });
});
