import { Context } from 'hono';
import { openPage } from './openPage';

export const obsidianGet = async (c: Context) => {
	const vault = c.req.param('vault');
	const file = c.req.param('path');

	const target = new URL('obsidian://open');
	target.searchParams.set('vault', vault);
	if (file) {
		target.searchParams.set('file', file);
	}

	const autoClose = c.req.query('close') !== '0';
	return openPage(c, target.toString(), { autoClose });
};
