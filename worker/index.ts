/**
 * Worker entry point.
 *
 * The site itself is prerendered static HTML served straight from the
 * ASSETS binding; this Worker exists only to handle form submissions.
 * wrangler.jsonc routes /api/* here first and serves everything else
 * from assets without invoking the Worker at all.
 */
import { handleSubmit, type Env } from './submit';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/submit') {
      if (request.method !== 'POST') {
        return new Response('Method not allowed', {
          status: 405,
          headers: { Allow: 'POST' },
        });
      }
      return handleSubmit(request, env);
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
