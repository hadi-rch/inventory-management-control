import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config'
import { prisma } from '../lib/prisma';

declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Unauthorized: No token provided' });
        }

        const token = authHeader.split(' ')[1];

        // jwt.verify ngebuat ulang signature menggunakan header dan payload dari token yang masuk 
        // serta secret key server, trus ngebandingin signature baru itu dengan signature yg asli 
        // yang ada di token.
        const decoded = jwt.verify(token, config.jwtSecret) as { userId: string };

        // nyari pengguna di database berdasarkan ID dari token
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
        });

        // Jika pengguna tidak ditemukan di DB (misal: sudah dihapus)
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized: User not found' });
        }

        const { password, ...userWithoutPassword } = user;

        //  Lampirkan data pengguna ke objek request
        req.user = userWithoutPassword;

        // Lanjutkan ke controller berikutnya
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }
};