import { getResume } from '@/lib/api';

/**
 * Downloads the resume set in WordPress. The file lives on the CMS domain, where
 * browsers ignore a link's `download` attribute and open the PDF instead, so it
 * is passed through here with a header that makes every browser save it.
 */
export async function GET(request: Request) {
  const fallback = new URL('/resume', request.url);
  const fileUrl = await getResume();
  if (!fileUrl || !URL.canParse(fileUrl)) return Response.redirect(fallback);

  try {
    const file = await fetch(fileUrl, { next: { revalidate: 3600 } });
    const type = file.headers.get('content-type') ?? '';
    if (!file.ok || !file.body || type.includes('text/html')) return Response.redirect(fallback);

    const extension = new URL(fileUrl).pathname.match(/\.(\w{2,5})$/)?.[1] ?? 'pdf';
    return new Response(file.body, {
      headers: {
        'Content-Type': type || 'application/pdf',
        'Content-Disposition': `attachment; filename="Al-Adil-Ashrafi-Saikat-Resume.${extension}"`,
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch {
    return Response.redirect(fallback);
  }
}
