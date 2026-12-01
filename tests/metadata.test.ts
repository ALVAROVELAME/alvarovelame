/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('metadados de compartilhamento', () => {
  it('publica informações consistentes e uma imagem PNG existente', () => {
    const html = readFileSync('index.html', 'utf8');
    const page = new DOMParser().parseFromString(html, 'text/html');
    const meta = (selector: string) => page.querySelector(selector)?.getAttribute('content');
    const origin = 'https://alvarovelame.vercel.app/';
    const imageUrl = `${origin}og-preview.png`;

    expect(page.documentElement.lang).toBe('pt-BR');
    expect(page.title).toBeTruthy();
    expect(meta('meta[name="description"]')).toBeTruthy();
    expect(page.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(origin);
    expect(meta('meta[property="og:type"]')).toBe('website');
    expect(meta('meta[property="og:url"]')).toBe(origin);
    expect(meta('meta[property="og:title"]')).toBe(page.title);
    expect(meta('meta[property="og:description"]')).toBe(meta('meta[name="description"]'));
    expect(meta('meta[property="og:image"]')).toBe(imageUrl);
    expect(meta('meta[name="twitter:card"]')).toBe('summary_large_image');
    expect(meta('meta[name="twitter:title"]')).toBe(page.title);
    expect(meta('meta[name="twitter:description"]')).toBe(meta('meta[name="description"]'));
    expect(meta('meta[name="twitter:image"]')).toBe(imageUrl);

    const image = readFileSync('public/og-preview.png');
    expect(image.subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    expect(image.readUInt32BE(16)).toBe(Number(meta('meta[property="og:image:width"]')));
    expect(image.readUInt32BE(20)).toBe(Number(meta('meta[property="og:image:height"]')));
  });
});
