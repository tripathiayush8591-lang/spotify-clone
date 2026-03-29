import express from 'express';
import { myProfile, registerUser } from '../controllers/userControllers';
import { isAuth } from '../middlewares/auth.js';

const router = express.Router();

router.post("/register",registerUser);
router.post("/login",registerUser);
router.get("/me",isAuth,myProfile);
router.get("/logout",isAuth,logoutUser);
router.get('/test', (req, res) => {
    res.send('User routes working');
});

export default router;
