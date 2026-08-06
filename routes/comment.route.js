import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";

import {
    addComment,
    getVideoComments,
    updateComment,
    deleteComment,
} from "../controllers/comment.controller.js";

const router = Router();

// Add Comment
router.post("/:videoId", verifyJWT, addComment);

// Get All Comments
router.get("/:videoId", getVideoComments);

// Update Comment
router.patch("/:commentId", verifyJWT, updateComment);

// Delete Comment
router.delete("/:commentId", verifyJWT, deleteComment);

export default router;