import { Hono } from 'hono';

import { openGet } from './openGet';
import { obsidianGet } from './obsidianGet';

const app = new Hono();

app.get('/obsidian/:vault/:path{.+}', obsidianGet);
app.get('/obsidian/:vault', obsidianGet);

app.get('/', openGet);

app.notFound((c) => new Response('Not found', { status: 404 }));

app.onError((err, c) => {
	console.error(err);
	return c.text('Internal server error', 500);
});

export default app;
