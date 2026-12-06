import { Marked } from "marked";

// Renders AI answers as markdown safely: raw HTML from the model is escaped,
// and only relative or http(s) links are allowed.

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const safe = new Marked({
  gfm: true,
  breaks: false,
  renderer: {
    html({ text }) {
      return escapeHtml(text);
    },
    link({ href, tokens }) {
      const label = this.parser.parseInline(tokens);
      const ok = /^(\/(?!\/)|https?:\/\/|#)/i.test(href ?? "");
      if (!ok) return label;
      const external = /^https?:\/\//i.test(href);
      return `<a href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`;
    },
    image({ text }) {
      return escapeHtml(text ?? "");
    },
  },
});

export function renderMarkdown(md: string): string {
  return safe.parse(md, { async: false });
}
