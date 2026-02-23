import { Context } from 'hono';
import { html } from 'hono/html';

export const openPage = (c: Context, url: string, { autoClose = true } = {}) =>
	c.html(
		html`<!doctype html>
			<html lang="en">
				<head>
					<meta charset="utf-8" />
					<meta name="viewport" content="width=device-width, initial-scale=1" />
					<title>Opening link…</title>
					<style>
						*,
						*::before,
						*::after {
							box-sizing: border-box;
						}
						body {
							font-family: system-ui, -apple-system, sans-serif;
							display: flex;
							align-items: center;
							justify-content: center;
							min-height: 100dvh;
							margin: 0;
							background: #111;
							color: #e4e4e7;
						}
						.card {
							text-align: center;
							max-width: 28rem;
							padding: 2rem;
						}
						p {
							margin: 0 0 1.5rem;
							color: #a1a1aa;
						}
						code {
							display: block;
							margin-top: 0.5rem;
							padding: 0.5rem 0.75rem;
							border-radius: 0.375rem;
							background: #1e1e22;
							color: #e4e4e7;
							font-size: 0.85rem;
							word-break: break-all;
						}
						a {
							display: inline-block;
							padding: 0.6rem 1.5rem;
							border-radius: 0.375rem;
							background: #3b82f6;
							color: #fff;
							text-decoration: none;
							font-weight: 500;
							transition: background 0.15s;
						}
						a:hover {
							background: #2563eb;
						}
					</style>
				</head>
				<body>
					<div class="card">
						<p>Opening link&hellip;<code>${url}</code></p>
						<a id="open" href="${url}">Open manually</a>
					</div>
					<script>
						location.href = document.getElementById('open').href;
						${autoClose ? html`setTimeout(() => window.close(), 500);` : ''}
					</script>
				</body>
			</html>`
	);
