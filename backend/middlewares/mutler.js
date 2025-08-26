// import multer from "multer";

// const storage = multer.memoryStorage();
// export const singleUpload = multer({storage}).single("file");

// middlewares/mutler.js
import multer from 'multer';

const storage = multer.memoryStorage(); // or diskStorage if saving locally

const upload = multer({ storage });

export const singleUpload = upload.single('file'); // ✅ named export