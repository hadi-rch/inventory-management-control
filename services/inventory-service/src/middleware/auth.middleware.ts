import { Request, Response, NextFunction } from 'express';
import axios from 'axios';

interface UserData {
    id: string;
    name: string;
    email: string;
    role: 'USER' | 'ADMIN';
}

interface RequestWithUser extends Request {
    user?: UserData;
}

export const authMiddleware = async (req: RequestWithUser, res: Response, next: NextFunction) => {
    try {
        // 1. Ambil token dari header request yang masuk ke InventoryService
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Unauthorized: No token provided' });
        }
        const token = authHeader.split(' ')[1];

        // 2. Lakukan panggilan API ke UserService untuk verifikasi token
        // URL menunjuk ke endpoint /me di UserService (port 3002)
        const userServiceUrl = 'http://localhost:3002/api/users/me';

        const response = await axios.get(userServiceUrl, {
            headers: {
                // Teruskan token yang kita terima ke UserService
                Authorization: `Bearer ${token}`,
            },
        });

        // 3. Jika UserService merespon dengan sukses (status 200),
        //    lampirkan data pengguna ke request dan lanjutkan
        req.user = response.data as UserData; // response.data akan berisi data user dari UserService
        next();

    } catch (error) {
        // 4. Jika axios melempar error (misalnya UserService merespon 401),
        //    maka token tidak valid. Kirim error 401 kembali ke klien.
        return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }
};