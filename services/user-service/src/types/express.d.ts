// services/user-service/src/types/express.d.ts
import { UserData } from '../services/user.service';

// Kita perlu menambahkan 'Role' ke tipe UserData kita
// Buka user.service.ts dan pastikan 'role' ada di sana juga
// Untuk sekarang, kita definisikan di sini
interface UserWithRole extends UserData {
    role: 'USER' | 'ADMIN';
}

declare global {
    namespace Express {
        export interface Request {
            user?: UserWithRole; // Gunakan tipe yang sudah menyertakan 'role'
        }
    }
}