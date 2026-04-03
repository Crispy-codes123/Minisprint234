import { Request, Response, NextFunction} from 'express';

export const authenticate=( req: Request, res: Response, next: NextFunction)=>{

    const authHeader= req.headers.authorization;

    if(authHeader==='Bearer 5UYPkequ27Mj'){
        next();
    }
    else{
        res.status(401).json({message: 'Parola gresita!'});
    }
};