import { Router } from "express";
import verifyJWT from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import  {uploadVideo,getAllVideos,getVideoById}  from "../controllers/video.controller.js";

const router = Router();

router.get("/", getAllVideos);
router.get("/:videoId", getVideoById);





// Upload Video
router.post(
    "/upload-video",
    verifyJWT,
    upload.fields([
        {
            name: "video",
            maxCount: 1,
        },
        {
            name: "thumbnail",
            maxCount: 1,
        },
    ]),
    uploadVideo
);




export default router;