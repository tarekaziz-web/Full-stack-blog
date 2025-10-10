
import type { NextFunction, Request, Response } from 'express';


export const validationCheck = (Schema: any) => {
    return async (req: Request, res: Response, next: NextFunction) => {

        req.body = await Schema.parseAsync(req.body);
        next()

    }
}