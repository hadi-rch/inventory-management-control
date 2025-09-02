import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/api/products', (req: Request, res: Response) => {
    res.status(200).json({ status: 'Product Service is up and running' });
});

app.listen(PORT, () => {
    console.log(`Product Service is listening on port ${PORT}`);
});