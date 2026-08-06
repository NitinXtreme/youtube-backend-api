import Comment from "../models/comment.model.js";
import Video from "./models/video.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";



const addComment = asyncHandler(async(req,res)=>{
    const {videoId}= req.params;
    const { content }= req.body;

    if(!content?.trim()){
        throw new ApiError(400,"Comment content is required")
    }

    const video = await Video.findById(videoId)
    if(!video){
        throw new ApiError(404,"Video not found")
    }



    const comment = await Comment.create({
        content,
        owner:req.user._id,
        video:videoId,

    });
    const createdComment = await Comment.findById(comment._id).populate("owner","channelName avatar")
    return res.status(201).json(
        new ApiResponse(
            201,
            { comment: createdComment },
            "Comment added successfully"
        )
    )
})


const getVideoComments = asyncHandler(async (req, res) => {

    const { videoId } = req.params;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const video = await Video.findById(videoId);

    if (!video) {
        throw new ApiError(404, "Video not found");
    }

    const comments = await Comment.find({
        video: videoId,
    })
        .populate("owner", "channelName avatar")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    const totalComments = await Comment.countDocuments({
        video: videoId,
    });

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                comments,
                totalComments,
                currentPage: page,
                totalPages: Math.ceil(totalComments / limit),
            },
            "Comments fetched successfully"
        )
    );

});

const updateComment = asyncHandler (async(req,res)=>{
    const { commentId }= req.params;
    const { content } = req.body;
    if(content?.trim()){
        throw new ApiError(400,"Comment content is required")
    }

    const comment = await Comment.findById(commentId);
    if(!comment){
        throw new ApiError(404,"Comment not found")
    }
    if(comment.owner.toString() !== req.user._id.toString()){
        throw new ApiError(403,"You are not authorized to update this comment")
    }
    comment.content = content;
    comment.isEdited = true;
    await comment.save();
    const updatedComment = await Comment.findById(comment._id).populate("owner","channelName avatar")
    return res.status(200).json(
        new ApiResponse(
            200,
            { comment: updatedComment },
            "Comment updated successfully"
        )
    )



})

const deleteComment = asyncHandler(async(req,res)=>{

const { commentId } = req.params;
const comment = await Comment.findById(commentId);
if(!comment){
    throw new ApiError(404,"Comment not found")

}
if(comment.owner.toString()!== req.user._id.toString()){
    throw new ApiError(403,"You are not authorized to delete this comment")

}
await comment.findByIdAndDelete(commentId);
return res.status(200).json(
    new ApiResponse(
        200,
        {},
        "Comment deleted successfully"
    )
)
})

export {
    addComment,
    getVideoComments,
    updateComment,
    deleteComment
}