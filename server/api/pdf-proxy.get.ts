/**
 * PDF'i sunucu üzerinden getirir (CORS / yavaş tekrar yükleme sorunlarını azaltır).
 * Kullanım: /api/pdf-proxy?url=<encoded-pdf-url>
 */
export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const rawUrl = typeof query.url === "string" ? query.url : "";

  if (!rawUrl || !/^https?:\/\//i.test(rawUrl)) {
    throw createError({ statusCode: 400, statusMessage: "Geçersiz PDF URL" });
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw createError({ statusCode: 400, statusMessage: "Geçersiz PDF URL" });
  }

  const allowedHosts = [
    "supabase.co",
    "googleapis.com",
    "googleusercontent.com",
    "firebasestorage.app",
    "cloudflarestorage.com",
  ];
  const hostOk = allowedHosts.some(
    (h) => parsed.hostname === h || parsed.hostname.endsWith(`.${h}`)
  );
  if (!hostOk) {
    throw createError({ statusCode: 403, statusMessage: "İzin verilmeyen kaynak" });
  }

  const upstream = await fetch(parsed.toString(), {
    headers: { Accept: "application/pdf,*/*" },
  });

  if (!upstream.ok) {
    throw createError({
      statusCode: 502,
      statusMessage: `PDF alınamadı (${upstream.status})`,
    });
  }

  const buffer = Buffer.from(await upstream.arrayBuffer());

  setHeader(event, "Content-Type", "application/pdf");
  setHeader(event, "Content-Length", String(buffer.length));
  setHeader(event, "Cache-Control", "public, max-age=86400, stale-while-revalidate=604800");
  setHeader(event, "Access-Control-Allow-Origin", "*");

  return buffer;
});
