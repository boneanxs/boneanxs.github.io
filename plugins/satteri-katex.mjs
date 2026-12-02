// Render $inline$ and $$display$$ math with KaTeX at build time (Sätteri mdast plugin).
import katex from 'katex';

const render = (value, displayMode) =>
	katex.renderToString(value, { displayMode, throwOnError: false, strict: 'ignore', output: 'html' });

export const katexPlugin = {
	name: 'katex',
	math: (node) => ({ rawHtml: render(node.value, true) }),
	inlineMath: (node) => ({ rawHtml: render(node.value, false) }),
};
