import asyncHandler from "express-async-handler.js";
import Video from "../models/video.model.js";
import Like from "../models/like.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";


const toggleVideoLike = asyncHandler(async(req,res)=>{
    const {videoId} = req.params;
    const video = await Video.findById(videoId)
    if(!video){
        throw new ApiError(404,"Video not found")
    }
    const existinglike = await Like.findOne({
        likedBy:req.user._id,
        video:videoId,

    })
    if(existinglike){
        await Like.findByIdAndDelete(existinglike._id)  
        return res .status(200).json(
            new ApiResponse(200,{},"Video unlike successfully")
        )
    }

    await Like.create({
        LikedBy:req.user._id,
        video:videoId,
    })

       return res.status(201).json(
        new ApiResponse(
            201,
            {
                liked: true,
            },
            "Video liked successfully"
        )
    )
})


const getVideoLikes = asyncHandler(async(reqq,res)=>{
    const {videoId}= req.params;
    const video = await Video.findById(videoId)
    if(!video){
        throw new ApiError(404,"Video not found")

    }
    const totalLikes = await Like.countDocuments({video:videoId})

return res.status(200).json(
    new ApiResponse(
        200,
        {
            totalLikes,
        },
        "Total likes fetched successfully"
    )
)


})



export {
    toggleVideoLike,
    getVideoLikes,
};