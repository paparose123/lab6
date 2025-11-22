import { Request, Response } from 'express';
import { readFile, writeFile } from '../utils/fileUtils';

export const login = async (req: Request, res: Response) => {
    const { login, password } = req.body;
    const user = await readFile('user.json');

    if (user.login === login && user.password === password) {
        user.isLoggedIn = true;
        await writeFile('user.json', user);
        res.json({ success: true });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
};

export const logout = async (req: Request, res: Response) => {
    const user = await readFile('user.json');
    user.isLoggedIn = false;
    await writeFile('user.json', user);
    res.json({ success: true });
};