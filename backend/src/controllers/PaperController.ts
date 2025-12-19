import { Request, Response } from 'express';
import path from 'path';
import { PDFService } from '../services/PDFService';

export class PaperController {
    static async upload(req: Request, res: Response) {
        try {
            if (!req.file) {
                return res.status(400).json({ message: 'No file uploaded' });
            }

            const file = req.file;
            const fileUrl = `http://localhost:3000/uploads/${file.filename}`;

            // Parse PDF content
            let pdfText = '';
            try {
                pdfText = await PDFService.parsePDF(file.path);
                console.log('Parsed PDF Text Length:', pdfText.length);
            } catch (parseError) {
                console.error('PDF parsing failed (continuing upload):', parseError);
                // Continue without parsed text
            }

            res.status(200).json({
                message: 'File uploaded successfully',
                file: {
                    originalName: file.originalname,
                    filename: file.filename,
                    path: file.path,
                    url: fileUrl,
                    size: file.size,
                    textLength: pdfText.length
                }
            });
        } catch (error: any) {
            console.error('Upload error:', error);
            res.status(500).json({
                message: 'Upload failed',
                error: error.message || 'Internal server error'
            });
        }
    }

    static async analyze(req: Request, res: Response) {
        // Mock analysis result
        const mockAnalysis = {
            title: "Attention Is All You Need",
            authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar", "Jakob Uszkoreit", "Llion Jones", "Aidan N. Gomez", "Lukasz Kaiser", "Illia Polosukhin"],
            summary: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.",
            keywords: ["Neural Machine Translation", "Transformer", "Attention Mechanism", "Deep Learning", "NLP"],
            findings: [
                {
                    id: 1,
                    content: "The Transformer is the first transduction model relying entirely on self-attention to compute representations of its input and output without using sequence-aligned RNNs or convolution.",
                    page: 2
                },
                {
                    id: 2,
                    content: "Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train.",
                    page: 8
                }
            ],
            concepts: [
                { name: "Self-Attention", description: "An attention mechanism relating different positions of a single sequence in order to compute a representation of the sequence." },
                { name: "Multi-Head Attention", description: "Allows the model to jointly attend to information from different representation subspaces at different positions." }
            ]
        };

        res.json(mockAnalysis);
    }
}
