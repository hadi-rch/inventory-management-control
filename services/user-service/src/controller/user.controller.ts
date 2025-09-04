import { Request, Response } from 'express';
import { createUser, getAllUsers, loginUser } from '../services/user.service';

const validateRegistrationInput = (body: any): { error: string | null } => {
    const { name, email, password } = body;

    if (!name || !email || !password) {
        return { error: 'Fields name, email, and password are required.' };
    }

    if (typeof name !== 'string' || name.trim().length < 3) {
        return { error: 'Name must be a string with at least 3 characters.' };
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (typeof email !== 'string' || !emailRegex.test(email)) {
        return { error: 'Please provide a valid email address format.' };
    }

    if (typeof password !== 'string' || password.length < 8) {
        return { error: 'Password must be at least 8 characters long.' };
    }
    if (!/[a-z]/.test(password)) {
        return { error: 'Password must contain at least one lowercase letter.' };
    }
    if (!/[A-Z]/.test(password)) {
        return { error: 'Password must contain at least one uppercase letter.' };
    }
    if (!/[0-9]/.test(password)) {
        return { error: 'Password must contain at least one number.' };
    }

    // kalo semua validasi lolos
    return { error: null };
};

export const registerUserHandler = async (req: Request, res: Response) => {
    try {
        const validationResult = validateRegistrationInput(req.body);
        if (validationResult.error) {
            return res.status(400).json({ message: validationResult.error });
        }

        const { name, email, password } = req.body;

        // Assign default role 'USER' (adjust as needed)
        const user = await createUser({ name, email, password, role: 'USER' });
        res.status(201).json(user);

    } catch (error: any) {
        if (error.code === 'P2002') {
            return res.status(409).json({ message: "Email already use" });
        }
        res.status(500).json({ message: "error create user", error });
    }
}

export const loginUserHandler = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const { token } = await loginUser({ email, password });

        res.status(200).json({ token });

    } catch (error: any) {
        if (error.message === 'Invalid email or password') {
            return res.status(401).json({ message: error.message });
        }
        res.status(500).json({ message: 'Error logging in', error });
    }
};

export const getMeHandler = async (req: Request, res: Response) => {
    // Data 'user' sudah dilampirkan oleh authMiddleware
    // Kita bisa langsung mengaksesnya dari req.user
    const user = req.user;

    res.status(200).json(user);
};

export const getAllUsersHandler = async (req: Request, res: Response) => {
    try {
        const users = await getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error getting users' });
    }
};