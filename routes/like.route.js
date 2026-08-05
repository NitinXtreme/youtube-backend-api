import { Router } from "express";
import {verifyJWT } from "../middlewares/auth.middleware.js";
import { toggleVideoLike, getVideoLikes } from "../controllers/like.controller.js"; 


const router = Router();
router.post("/video/videoId", verifyJWT, toggleVideoLike);
// Total Likes
router.get("/video/videoId", getVideoLikes);    
export default router;