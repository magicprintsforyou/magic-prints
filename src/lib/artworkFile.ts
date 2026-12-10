// One rule for every product artwork file: the site may only continue when
// it holds the real file as a base64 data URL that /api/email can attach.
// A file name alone is never enough (that is how a paid PDF was lost).
export const MAX_PDF_BYTES = 2 * 1024 * 1024; // 2 MB; ~2.8 MB as base64, safe for the cart in localStorage and under the API limit
const MAX_IMAGE_DATA_URL_LENGTH = 2_000_000;

export const ARTWORK_ACCEPT = '.pdf,.jpg,.jpeg,.png,.webp';
export const ARTWORK_HELP = 'JPG, PNG, WebP or PDF (PDF up to 2 MB)';

const TOO_BIG = 'That PDF is over 2 MB, so the website cannot attach it safely. Please upload a smaller JPG, PNG or PDF, or contact us and we will tell you how to send the large file before you pay.';
const UNSUPPORTED = 'Please upload a JPG, PNG, WebP or PDF file (PDF up to 2 MB). Other formats cannot be attached by the website, so we cannot take the order or payment with them.';
const UNREADABLE = 'We could not read that file, so nothing was sent and no payment was opened. Please upload a smaller JPG, PNG or PDF, or contact us.';

function extension(name: string) {
  return name.split('.').pop()?.toLowerCase() || '';
}

export async function prepareArtworkFile(
  file: File,
  uploadImage: (file: File, bucket?: string) => Promise<string>,
): Promise<string> {
  const ext = extension(file.name);
  const isPdf = file.type === 'application/pdf' || ext === 'pdf';
  const isImage = ['jpg', 'jpeg', 'png', 'webp'].includes(ext) || /^image\/(jpeg|png|webp)$/.test(file.type);

  if (isPdf) {
    if (file.size > MAX_PDF_BYTES) throw new Error(TOO_BIG);
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error(UNREADABLE));
      reader.readAsDataURL(file);
    });
    const normalized = dataUrl.replace(/^data:[^;,]*;base64,/, 'data:application/pdf;base64,');
    if (!/^data:application\/pdf;base64,.+/.test(normalized)) throw new Error(UNREADABLE);
    return normalized;
  }

  if (!isImage) throw new Error(UNSUPPORTED);
  let url = '';
  try {
    url = await uploadImage(file, 'client-assets');
  } catch {
    throw new Error(UNREADABLE);
  }
  if (!/^data:image\/[^;,]+;base64,.+/.test(url) || url.length > MAX_IMAGE_DATA_URL_LENGTH) {
    throw new Error(UNREADABLE);
  }
  return url;
}
