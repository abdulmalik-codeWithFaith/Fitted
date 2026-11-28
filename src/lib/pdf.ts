import { ReactElement, createElement } from "react";
import type { DocumentProps } from "@react-pdf/renderer";
import { GeneratedCv } from "../types/result";
import { fileSafeName } from "./cvLayout";

/** Builds the CV as a PDF and saves it. The PDF code loads only when someone clicks download. */
export async function downloadCvPdf(cv: GeneratedCv): Promise<void> {
  const [{ pdf }, { default: CvDocument }] = await Promise.all([
    import("@react-pdf/renderer"),
    import("../components/results/CvDocument"),
  ]);

  const element = createElement(CvDocument, { cv }) as unknown as ReactElement<DocumentProps>;
  const blob = await pdf(element).toBlob();

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${fileSafeName(cv.fullName)}-CV.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}