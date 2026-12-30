import { NextResponse, type NextRequest } from 'next/server';
import { isMarkdownPreferred, rewritePath } from 'fumadocs-core/negotiation';
import { docsContentRoute, docsRoute } from '@/lib/shared';

// Agent-facing content negotiation for the English /docs/**.
//
// AI agents reach for markdown two ways, each with its own mechanism:
//   1. `<docs-url>.md`          a `beforeFiles` rewrite in next.config.mjs.
//   2. `Accept: text/markdown`  this file.
// Both end at the markdown mirror, /llms.mdx/docs/<slug>/content.md, which
// answers text/markdown + X-Robots-Tag: noindex. Browsers never list a markdown
// type in Accept, so people always get the HTML page.
//
// A client may use both at once: Claude Code asks for `text/markdown` in Accept
// on `.md` URLs too. This file must leave those to the rewrite, or it asks the
// mirror for a page called "faq.md" and the agent gets a 404.
//
// This must stay the ONLY proxy file. Until 2026-12-22 there was a second one at
// the repo root; Next.js ran that one and ignored this one without a warning.
// Locales negotiate in next.config.mjs, not here.

const { rewrite: toMirror } = rewritePath(
  `${docsRoute}{/*path}`,
  `${docsContentRoute}{/*path}/content.md`,
);

export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  if (pathname.endsWith('.md')) return NextResponse.next();

  if (isMarkdownPreferred(request)) {
    const mirror = toMirror(pathname);
    if (mirror) return NextResponse.rewrite(new URL(mirror, request.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/docs', '/docs/:path*'],
};
