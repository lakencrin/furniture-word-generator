import { CommandExecutionError, createReport } from "docx-templates/lib/browser";
import { FurnitureData } from "../interfaces/FurnitureFormData";

async function readTemplate() {
    const response = await fetch('/static/template.docx');
        
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return await response.arrayBuffer();
}

function restorePlaceholder(commandCode?: string) {
  const code = String(commandCode ?? "").trim();

  const cleanCode = code
    .replace(/^INS\s+/, "")
    .replace(/^=\s+/, "")
    .trim();

  return `{${cleanCode}}`;
}

export async function generateDocument(data: FurnitureData): Promise<Uint8Array> {
  const template = await readTemplate();

  return createReport({
    template: template,
    data,
    cmdDelimiter: ["{", "}"],
    processLineBreaks: true,
    rejectNullish: true,
    failFast: false,
    errorHandler: (_err: any, commandCode: any) => {
        const code = String(commandCode ?? "").trim();
        return restorePlaceholder(code);
    },
  });
}