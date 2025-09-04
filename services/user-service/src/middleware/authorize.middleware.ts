// services/user-service/src/middleware/authorize.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { Role } from '@prisma/client';

// Ini adalah 'higher-order function'. Ia menerima peran yang diizinkan,
// lalu mengembalikan fungsi middleware Express.
export const authorize = (allowedRoles: Role[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = req.user;

        // Periksa apakah pengguna ada dan perannya termasuk dalam daftar yang diizinkan
        if (!user || !allowedRoles.includes(user.role)) {
            // 403 Forbidden: Anda diautentikasi, tapi tidak punya izin.
            return res.status(403).json({ message: 'Forbidden: You do not have permission to access this resource.' });
        }

        // Jika punya izin, lanjutkan ke controller
        next();
    };
};