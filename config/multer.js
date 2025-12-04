import multer from 'multer';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Resolve caminho absoluto para evitar discrepâncias entre process.cwd() e __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Para Vercel: usa pasta temporária. Para local: usa public/uploads/ (absolute path)
const uploadDir = process.env.NODE_ENV === 'production'
    ? os.tmpdir()
    : path.join(__dirname, '..', 'public', 'uploads');

// Garante que a pasta existe em desenvolvimento
if (!fs.existsSync(uploadDir) && process.env.NODE_ENV !== 'production') {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // limite de 5MB
    },
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png|gif/;
        const mimetype = filetypes.test(file.mimetype);
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

        if (mimetype && extname) {
            return cb(null, true);
        }
        cb(new Error('Apenas imagens são permitidas!'));
    }
});

export default upload;