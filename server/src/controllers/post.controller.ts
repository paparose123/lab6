import { Request, Response } from 'express';
import { readFile, writeFile } from '../utils/fileUtils';

export const getPosts = async (req: Request, res: Response) => {
    const posts = await readFile('posts.json');
    res.json(posts);
};

export const createPost = async (req: Request, res: Response) => {
    const posts = await readFile('posts.json');
    const newPost = { ...req.body, id: Date.now().toString() };
    posts.push(newPost);
    await writeFile('posts.json', posts);
    res.json(newPost);
};