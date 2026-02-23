import { Context } from 'hono';
import { openPage } from './openPage';

const ALLOWED_SCHEMES = ['obsidian:', 'notion:', 'vscode:', 'zotero:', 'calibre:'];

export const openGet = async (c: Context) => {
	const url = c.req.query('url');

	if (!url) {
		return c.text('Missing ?url= parameter', 400);
	}

	let parsed: URL;
	try {
		parsed = new URL(url);
	} catch {
		return c.text('Invalid URL', 400);
	}

	if (!ALLOWED_SCHEMES.some((s) => parsed.protocol === s)) {
		return c.text(`Scheme not allowed: ${parsed.protocol}`, 403);
	}

	const autoClose = c.req.query('close') !== '0';
	return openPage(c, url, { autoClose });
};
