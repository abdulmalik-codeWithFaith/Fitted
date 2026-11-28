export const MAX_PDF_BYTES = 3 * 1024 * 1024;

export const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

export interface PickedPdf {
  name: string;
  size: number;
  base64: string;
}

/** Checks the file and returns it as base64, or a message the user can act on. */
export async function readPdf(file: File): Promise<{ pdf: PickedPdf } | { error: string }> {
  if (file.size === 0) return { error: "That file is empty. Choose your CV as a PDF." };
  if (file.size > MAX_PDF_BYTES) {
    return {
      error: `That file is ${formatSize(file.size)}. The limit is 3 MB. Export a smaller PDF and try again.`,
    };
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  // A real PDF starts with "%PDF-", whatever the file is called.
  const header = String.fromCharCode(...Array.from(bytes.subarray(0, 5)));
  if (header !== "%PDF-") return { error: "That doesn't look like a PDF. Upload your CV as a PDF file." };

  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...Array.from(bytes.subarray(i, i + chunk)));
  }
  return { pdf: { name: file.name, size: file.size, base64: window.btoa(binary) } };
}