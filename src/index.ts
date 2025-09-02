import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';
import categoryRoutes from './routes/category.routes'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.use('/api/categories', categoryRoutes);

app.listen(PORT, () => {
    console.log(`Product Service is listening on port ${PORT}`);
});