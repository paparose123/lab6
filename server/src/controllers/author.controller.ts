import { Request, Response } from 'express';
import { readFile, writeFile } from '../utils/fileUtils';

export const getAuthors = async (req: Request, res: Response) => {
    const authors = await readFile('authors.json');
    res.json(authors);
};

export const createAuthor = async (req: Request, res: Response) => {
    const authors = await readFile('authors.json');
    const { name, avatar } = req.body;

    if (authors.find((a: any) => a.name === name)) {
        res.status(400).json({ message: 'Author with that name is already exist' });
        return;
    }

    const newAuthor = { id: Date.now().toString(), name, avatar };
    authors.push(newAuthor);
    await writeFile('authors.json', authors);
    res.json(newAuthor);
};

export const getAuthorPosts = async (req: Request, res: Response) => {
    const { id } = req.params;
    const authors = await readFile('authors.json');

    if (!authors.find((a: any) => a.id === id)) {
        res.status(404).json({ message: 'Author not found' });
        return;
    }

    const posts = await readFile('posts.json');
    const authorPosts = posts.filter((p: any) => p.authorId === id);
    res.json(authorPosts);
};