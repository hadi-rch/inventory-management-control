import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { User } from "@prisma/client";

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