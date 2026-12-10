// Renders 1200×630 link-preview images at build time (satori → SVG → PNG).
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const fontFile = (pkg: string, file: string) =>
  fs.readFileSync(path.resolve('node_modules/@fontsource', pkg, 'files', file));

const fonts = [
  { name: 'Plex Mono', weight: 400, style: 'normal', data: fontFile('ibm-plex-mono', 'ibm-plex-mono-latin-400-normal.woff') },
  { name: 'Plex Mono', weight: 600, style: 'normal', data: fontFile('ibm-plex-mono', 'ibm-plex-mono-latin-600-normal.woff') },
  { name: 'Plex Mono', weight: 700, style: 'normal', data: fontFile('ibm-plex-mono', 'ibm-plex-mono-latin-700-normal.woff') },
  { name: 'Plex Sans', weight: 400, style: 'normal', data: fontFile('ibm-plex-sans', 'ibm-plex-sans-latin-400-normal.woff') },
] as const;

// Dark-theme tokens from global.css.
const c = {
  ink: '#0A111D',
  panel: '#111B2C',
  border: '#1E2C42',
  teal: '#4FD1C5',
  amber: '#F2A93B',
  text: '#ECEFF4',
  muted: '#8593AA',
  faint: '#54627A',
};

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export interface OgCard {
  /** Small label above the title, e.g. "CASE STUDY". */
  eyebrow: string;
  title: string;
  description?: string;
  /** Short facts shown along the bottom, e.g. tags or a date. */
  chips?: string[];
}

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

export async function renderOgImage({ eyebrow, title, description, chips = [] }: OgCard): Promise<Uint8Array> {
  const titleSize = title.length > 60 ? 52 : title.length > 36 ? 60 : 72;

  // Fixed-size frame with an inset column: padding on the frame would be added to its size.
  const frame = (children: Node[]) =>
    h('div', {
      width: 1200, height: 630, display: 'flex', backgroundColor: c.ink, color: c.text, fontFamily: 'Plex Sans',
      backgroundImage: `radial-gradient(circle at 10% 0%, ${c.teal}22, transparent 45%), radial-gradient(circle at 100% 20%, ${c.amber}14, transparent 40%)`,
      borderTop: `6px solid ${c.teal}`,
    }, [
      h('div', { width: 1056, height: 496, margin: '62px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }, children),
    ]);

  const tree = frame(
    [
      h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
        h('div', { display: 'flex', alignItems: 'center', gap: 14, fontFamily: 'Plex Mono', fontWeight: 600, fontSize: 30 }, [
          h('div', { width: 14, height: 14, borderRadius: 7, backgroundColor: c.teal }),
          'MTH_',
        ]),
        h('div', { display: 'flex', fontFamily: 'Plex Mono', fontSize: 24, color: c.faint }, 'xtareq.github.io'),
      ]),
      h('div', { display: 'flex', flexDirection: 'column' }, [
        h('div', { display: 'flex', fontFamily: 'Plex Mono', fontSize: 24, letterSpacing: 2, color: c.teal, marginBottom: 20 }, [
          h('span', { color: c.faint, marginRight: 12 }, '//'),
          eyebrow,
        ]),
        h('div', { display: 'flex', fontFamily: 'Plex Mono', fontWeight: 700, fontSize: titleSize, lineHeight: 1.1, color: c.text }, clip(title, 90)),
        description
          ? h('div', { display: 'flex', fontSize: 28, lineHeight: 1.45, color: c.muted, marginTop: 24, maxWidth: 1000 }, clip(description, 150))
          : h('div', { display: 'flex' }),
      ]),
      h('div', { display: 'flex', gap: 12, flexWrap: 'wrap' },
        chips.slice(0, 5).map((chip) =>
          h('div', {
            display: 'flex', fontFamily: 'Plex Mono', fontSize: 20, color: c.muted, padding: '6px 14px',
            border: `1px solid ${c.border}`, backgroundColor: c.panel, borderRadius: 3,
          }, chip),
        ),
      ),
    ],
  );

  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: fonts as any });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

/** Square app icon ("T_" on ink), e.g. 180px for apple-touch-icon. */
export async function renderIcon(size: number): Promise<Uint8Array> {
  const tree = h('div', {
    width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center',
    backgroundColor: c.ink, color: c.teal, fontFamily: 'Plex Mono', fontWeight: 700, fontSize: Math.round(size * 0.48),
  }, 'T_');
  const svg = await satori(tree as any, { width: size, height: size, fonts: fonts as any });
  return new Resvg(svg).render().asPng();
}
