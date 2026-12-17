import { readFile, realpath } from 'fs/promises';
import path from 'path';
import { withSiteActivity } from '../site-activity-shell';
import { prepareInteriorPage } from '../page-renderer';
import { isPublicAsset, staticBuildExcludedDirectories } from '../insights/security';

type Params = {
  params: {
    slug: string[];
  };
};

function contentTypeFor(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === '.html') return 'text/html; charset=utf-8';
  if (ext === '.css') return 'text/css; charset=utf-8';
  if (ext === '.js') return 'application/javascript; charset=utf-8';
  if (ext === '.json') return 'application/json; charset=utf-8';
  if (ext === '.xml') return 'application/xml; charset=utf-8';
  if (ext === '.txt' || ext === '.md') return 'text/plain; charset=utf-8';
  if (ext === '.svg') return 'image/svg+xml';
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.gif') return 'image/gif';
  if (ext === '.ico') return 'image/x-icon';
  if (ext === '.woff') return 'font/woff';
  if (ext === '.woff2') return 'font/woff2';
  if (ext === '.ttf') return 'font/ttf';
  if (ext === '.otf') return 'font/otf';
  if (ext === '.pdf') return 'application/pdf';
  if (ext === '.glb') return 'model/gltf-binary';
  if (ext === '.wasm') return 'application/wasm';

  return 'application/octet-stream';
}

export async function GET(request: Request, { params }: Params) {
  if (params.slug.join('/') === 'api/multiplayer/config') {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
      || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !publishableKey) {
      return Response.json(
        { error: 'Realtime multiplayer is not configured.' },
        { status: 503, headers: { 'cache-control': 'no-store' } }
      );
    }

    return Response.json(
      { url, publishableKey },
      { headers: { 'cache-control': 'no-store' } }
    );
  }

  const root = process.cwd();
  const cleanSegments = params.slug.filter(Boolean);
  if (!isPublicAsset(cleanSegments)) return new Response('Not found', { status: 404 });

  const candidates = [
    path.join(root, ...cleanSegments, 'index.html'),
    path.join(root, ...cleanSegments)
  ];
  if (!path.extname(cleanSegments[cleanSegments.length - 1]) && !staticBuildExcludedDirectories.has(cleanSegments[0])) {
    candidates.push(path.join(root, ...cleanSegments) + '.html');
  }

  for (const candidate of candidates) {
    const normalized = path.normalize(candidate);
    if (!normalized.startsWith(path.normalize(root + path.sep))) {
      return new Response('Not found', { status: 404 });
    }

    try {
      const actualPath = await realpath(normalized);
      if (!actualPath.startsWith(path.normalize(root + path.sep))) continue;
      if (path.extname(normalized).toLowerCase() === '.html') {
        const html = await readFile(normalized, 'utf8');
        const enhanced = prepareInteriorPage(html, new URL(request.url).pathname);

        return new Response(withSiteActivity(enhanced), {
          headers: { 'content-type': 'text/html; charset=utf-8' }
        });
      }

      const content = await readFile(normalized);
      if (normalized.endsWith('.mp4')) {
        const length = content.byteLength;
        const headers = new Headers({ 'content-type': 'video/mp4', 'accept-ranges': 'bytes' });
        const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
        if (range && (range[1] || range[2])) {
          const start = range[1] ? Number(range[1]) : Math.max(0, length - Number(range[2]));
          const end = range[1] && range[2] ? Math.min(length - 1, Number(range[2])) : length - 1;
          if (start > end) {
            headers.set('content-range', 'bytes */' + length);
            return new Response(null, { status: 416, headers });
          }
          headers.set('content-range', 'bytes ' + start + '-' + end + '/' + length);
          headers.set('content-length', String(end - start + 1));
          return new Response(content.subarray(start, end + 1), { status: 206, headers });
        }
        headers.set('content-length', String(length));
        return new Response(content, { headers });
      }
      return new Response(content, {
        headers: { 'content-type': contentTypeFor(normalized) }
      });
    } catch {
      // Try next candidate.
    }
  }

  return new Response('Not found', { status: 404 });
}
