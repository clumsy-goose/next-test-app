import { NextResponse } from 'next/server';
// import { geolocation, ipAddress } from '@vercel/functions'


function firstHeader(headers, keys) {
  for (const key of keys) {
    const v = headers.get(key);
    if (v) return v;
  }
  return '';
}

export function middleware(request,context) {
  // 在 Next.js Middleware（Edge Runtime）里：
  // - `request.geo` 在本地 dev 往往是 undefined；线上取决于平台/适配层是否注入
  // - 因此这里同时尝试从常见代理头里读取 geo

  const newHeader = new Headers(request.headers);
  newHeader.set('x-middleware', 'streaming');
  console.log('/////////////',context.waitUntil)

  const response = NextResponse.next({
    request: {
      headers: newHeader,
    },
  });

  const ip =
    request.headers.get('clientIp')
    // ||
    // (request.headers.get('x-forwarded-for') || '').split(',')[0]?.trim() ||
    // request.headers.get('x-real-ip') ||
    // '';

  const geo = request.headers.get('geo') || {};
console.log('/////////////',geo)
console.log('/////////////',ip)
  const country =
    geo.country ||
    firstHeader(request.headers, [
      // EdgeOne/自定义
      'x-geo-country',
      'x-edgeone-geo-country',
      // Cloudflare
      'cf-ipcountry',
      // Vercel
      'x-vercel-ip-country',
    ]);

  const region =
    geo.region ||
    firstHeader(request.headers, [
      'x-geo-region',
      'x-edgeone-geo-region',
      'x-vercel-ip-region',
    ]);

  const city =
    geo.city ||
    firstHeader(request.headers, [
      'x-geo-city',
      'x-edgeone-geo-city',
      'x-vercel-ip-city',
    ]);

  const source = geo.country ? 'request.geo' : country ? 'headers' : 'none';
  const ok = country ? '1' : '0';

  // 让你在浏览器 DevTools -> Network -> 任意请求 -> Response Headers 里直接看到
  response.headers.set('x-debug-geo-ok', ok);
  response.headers.set('x-debug-geo-source', source);
  // response.headers.set('x-debug-geo-vercel',JSON.stringify(geolocation(request)))
  // response.headers.set('x-debug-ip-vercel',JSON.stringify(ipAddress(request)))
  response.headers.set('x-debug-geo',JSON.stringify(geo))
  response.headers.set('x-debug-ip', ip);
  if (country) response.headers.set('x-debug-geo-country', country);
  if (region) response.headers.set('x-debug-geo-region', region);
  if (city) response.headers.set('x-debug-geo-city', city);

  // 方便排查：把 middleware 看到的 geo 结构裁剪后塞到 header（避免太长）
  try {
    const geoJson = JSON.stringify(geo);
    if (geoJson && geoJson !== '{}' && geoJson.length < 800) {
      response.headers.set('x-debug-geo-json', geoJson);
    }
  } catch (_) {
    // ignore
  }

  // 服务端日志也会打印（本地 `next dev` 终端可见）
  // eslint-disable-next-line no-console
  console.log('[middleware geo]', {
    url: request.url,
    ok,
    source,
    ip,
    country,
    region,
    city,
    geo,
  });

  return response;
}

export const config = {
};