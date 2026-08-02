import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { changeCurrentPassword, getCurrentUser, loginUser, logoutUser, refreshAccessToken, registerUser } from "../controllers/user.controller.js";
import verifyJWT from "../middlewares/auth.middleware.js";
import updateAvatar from "../controllers/updateAvatar.js";

const router = Router();

router.post(
    "/register",
    upload.single("avatar"),
    registerUser
);

router.post("/login",
    loginUser
)
router.post("/refresh-toke",refreshAccessToken)
router.post("logoutUser",verifyJWT,logoutUser)
router.get("/currentUser",verifyJWT,getCurrentUser)
router.patch("/changePassword",verifyJWT,changeCurrentPassword)
router.patch("/updateAvatar",verifyJWT,updateAvatar)
router.patch  ( "/update-avatar",
    verifyJWT,
    upload.single("avatar"),
    updateAvatar
);








export default router;