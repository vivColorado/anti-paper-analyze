import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { PaperController } from '../controllers/PaperController';

const router = Router();

// Configure multer for file storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

router.post('/upload', upload.single('file'), PaperController.upload);
router.get('/analyze/:id', PaperController.analyze);

export default router;
