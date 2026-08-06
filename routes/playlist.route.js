import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";

import {
    createPlaylist,
    getUserPlaylists,
    getPlaylistById,
    updatePlaylist,
    deletePlaylist,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
} from "../controllers/playlist.controller.js";

const router = Router();


// Create Playlist
router.post(
    "/",
    verifyJWT,
    createPlaylist
);

// Get Logged-in User Playlists
router.get(
    "/",
    verifyJWT,
    getUserPlaylists
);

// Get Playlist By Id
router.get(
    "/:playlistId",
    getPlaylistById
);

// Update Playlist
router.patch(
    "/:playlistId",
    verifyJWT,
    updatePlaylist
);

// Delete Playlist
router.delete(
    "/:playlistId",
    verifyJWT,
    deletePlaylist
);


router.post(
    "/:playlistId/videos/:videoId",
    verifyJWT,
    addVideoToPlaylist
);

router.delete(
    "/:playlistId/videos/:videoId",
    verifyJWT,
    removeVideoFromPlaylist
);

export default router;