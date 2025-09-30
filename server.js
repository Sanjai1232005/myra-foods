import express from "express";
import {fileURLToPath} from "url";
import path from "path";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000; 

app.use(express.static(path.join(__dirname, 'public')));

app.get('/cart', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'cart.html'));
});

app.listen(PORT, () => {
  console.log(`🛒 Express server running at http://localhost:${PORT}`);
});

