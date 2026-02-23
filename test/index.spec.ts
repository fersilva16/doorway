import { SELF } from 'cloudflare:test';
import { describe, it, expect } from 'vitest';

describe('doorway', () => {
	it('returns 400 when no url param is provided', async () => {
		const response = await SELF.fetch('https://doorway.test/');
		expect(response.status).toBe(400);
		expect(await response.text()).toBe('Missing ?url= parameter');
	});

	it('returns 400 for an invalid url', async () => {
		const response = await SELF.fetch('https://doorway.test/?url=not-a-url');
		expect(response.status).toBe(400);
		expect(await response.text()).toBe('Invalid URL');
	});

	it('returns 403 for a disallowed scheme', async () => {
		const response = await SELF.fetch('https://doorway.test/?url=https://example.com');
		expect(response.status).toBe(403);
		expect(await response.text()).toContain('Scheme not allowed');
	});

	it('returns an HTML page that opens an obsidian:// url', async () => {
		const target = 'obsidian://open?vault=Notes&file=hello';
		const response = await SELF.fetch(`https://doorway.test/?url=${encodeURIComponent(target)}`);
		expect(response.status).toBe(200);
		expect(response.headers.get('content-type')).toContain('text/html');

		const body = await response.text();
		const escaped = target.replace(/&/g, '&amp;');
		expect(body).toContain(escaped);
		expect(body).toContain(`href="${escaped}"`);
	});

	it('returns 404 for unknown routes', async () => {
		const response = await SELF.fetch('https://doorway.test/unknown');
		expect(response.status).toBe(404);
	});
});

describe('obsidian', () => {
	it('opens vault root with /obsidian/:vault', async () => {
		const response = await SELF.fetch('https://doorway.test/obsidian/Notes');
		expect(response.status).toBe(200);

		const body = await response.text();
		expect(body).toContain('obsidian://open?vault=Notes');
		expect(body).not.toContain('file=');
	});

	it('opens a file with /obsidian/:vault/path/to/file', async () => {
		const response = await SELF.fetch('https://doorway.test/obsidian/Notes/daily/2026-02-23');
		expect(response.status).toBe(200);

		const body = await response.text();
		expect(body).toContain('obsidian');
		expect(body).toContain('vault=Notes');
		expect(body).toContain('file=daily%2F2026-02-23');
	});
});
