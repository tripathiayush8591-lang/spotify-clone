import jwt from 'jsonwebtoken';
import { User } from '../models/user';

export const isAuth = async (req, res, next) => {

    try{
         const token=req.cookies.token;

     if(!token){
         return res.status(401).json({
            message: "Please login",
         });
     }

     const decodedData=jwt.verify(token,process.env.JWT_SECRET);

     if(!decodedData){
      
        return res.status(403).json({
            message:"Token expired"
        });
        
        res.user= await User.findById(decodedData.id);
        next();
    
     }
    } 
    
    catch(error){
         res.status(500).json({
            message: "Please login",
         });
        }

    };