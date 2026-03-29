import express from 'express';
// Add .js extension here! Also, make sure to import your login and logout controllers.
import { myProfile, registerUser, loginUser, logoutUser } from '../controllers/userControllers.js';
import { isAuth } from '../middleware/isAuth.js';

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser); // Changed from registerUser to loginUser
router.get("/me", isAuth, myProfile);
router.get("/logout", isAuth, logoutUser);
router.get('/test', (req, res) => {
    res.send('User routes working');
});

export default router;