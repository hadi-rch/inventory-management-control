import { Request, Response, NextFunction } from 'express';

// Extend Express Request interface to include 'user'
interface UserData {
    id: string;
    name: string;
    email: string;
    role: 'USER' | 'ADMIN';
}

interface RequestWithUser extends Request {
    user?: UserData;
}

// Definisikan tipe Role di sini karena service ini tidak terhubung langsung ke Prisma UserService
type Role = 'USER' | 'ADMIN';

export const authorize = (allowedRoles: Role[]) => {
    return (req: RequestWithUser, res: Response, next: NextFunction) => {
        // Ambil data pengguna yang sudah dilampirkan oleh authMiddleware sebelumnya
        const user = req.user;

        // pastikan data pengguna ada
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        // periksa apakah peran pengguna termasuk dalam daftar yang diizinkan
        if (!allowedRoles.includes(user.role)) {
            // 403 Forbidden: Anda dikenali (authenticated), tapi tidak punya izin (not authorized).
            return res.status(403).json({ message: 'Forbidden: You do not have the required permissions.' });
        }

        // Jika semua pemeriksaan lolos, izinkan akses ke controller
        next();
    };
};