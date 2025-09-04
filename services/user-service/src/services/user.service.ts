import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { User } from "@prisma/client";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export type UserData = Omit<User, "password">;

export const createUser = async (input: Omit<User, "id" | "createdAt" | "updatedAt">): Promise<UserData> => {
    const hashedPassword = await bcrypt.hash(input.password, 10);

    const user = await prisma.user.create({
        data: {
            email: input.email,
            name: input.name,
            password: hashedPassword,
        },
    });
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
}

export const loginUser = async (input: Pick<User, 'email' | 'password'>): Promise<{ token: string }> => {
    const user = await prisma.user.findUnique({
        where: {
            email: input.email
        }
    });

    if (!user || !(await bcrypt.compare(input.password, user.password))) {
        throw new Error('Invalid email or password');
    }

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        throw new Error('JWT secret not configured');
    }

    const token = jwt.sign({ userId: user.id }, jwtSecret!, {
        expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    });

    return { token };
}

export const getUserById = async (id: string): Promise<UserData | null> => {
    const user = await prisma.user.findUnique({
        where: { id },
    });

    if (!user) return null;

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
};

export const getAllUsers = async (): Promise<UserData[]> => {
    const users = await prisma.user.findMany();
    
    return users.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    });
};
