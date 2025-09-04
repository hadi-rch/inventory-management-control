import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

function getEnv(key: string): string {
    const value = process.env[key];
    if (value === undefined) {
        throw new Error(`FATAL ERROR: Environment variable ${key} is not set.`);
    }
    return value;
}

export const config = {
    jwtSecret: getEnv('JWT_SECRET'),
    jwtExpiresIn: getEnv('JWT_EXPIRES_IN'),
    databaseUrl: getEnv('DATABASE_URL'),
};