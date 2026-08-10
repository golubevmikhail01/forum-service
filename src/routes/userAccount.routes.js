import {Router} from "express";
import {
    register,
    login,
    deleteUser,
    updateUser,
    addRole,
    deleteRole,
    changePassword,
    getUser
} from '../controllers/userAccount.controller.js'
import validate from "../middlewares/validation.middleware.js";

const router = Router();

router.post('/register', validate('register'), register);
router.post('/login', login);
router.delete('/user/:login', deleteUser);
router.patch('/user/:login', validate('updateUser'), updateUser);
router.patch('/user/:login/role/:role', validate('changeRoles', 'params'),addRole);
router.delete('/user/:login/role/:role', validate('changeRoles', 'params'),deleteRole);
router.patch('/password', changePassword);
router.get('/user/:login', getUser);

export default router;