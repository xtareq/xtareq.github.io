import type { APIRoute } from 'astro';
import { renderIcon } from '../lib/og';

export const GET: APIRoute = async () =>
  new Response((await renderIcon(180)) as BodyInit, { headers: { 'Content-Type': 'image/png' } });
