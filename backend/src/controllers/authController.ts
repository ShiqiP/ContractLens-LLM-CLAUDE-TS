import { Request, Response } from 'express';

export const login = (req: Request, res: Response) => {
  // Login logic
  res.json({ message: 'Login successful' });
};