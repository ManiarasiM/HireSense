
import fs from "fs/promises";
import { PDFParse } from "pdf-parse";

export const extractPDFText = async (filePath) => {
    let parser;

    try {
        const fileBuffer = await fs.readFile(filePath);

        // Initialize PDF parser
        parser = new PDFParse({
            data: new Uint8Array(fileBuffer)
        });

        // Extract text
        const result = await parser.getText();

        const extractedText = result.text.trim();

        if (!extractedText) {
            throw new Error(
                "No readable text found in this PDF"
            );
        }

        return extractedText;

    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
};
