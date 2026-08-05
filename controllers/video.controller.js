    // Step 1 : Get Data---{title,description}
    // Step 2 : Validate Fields     -.some((field) => !field?.trim())
    // Step 3 : Get Local Paths
    // Step 4 : Upload To Cloudinary
    // Step 5 : Create Video
    // Step 6 : Get Created Video
    // Step 7 : Send Response

import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import uploadOnCloudinary from "../utils/cloudinary.js";
import Video from "../models/video.model.js";


const uploadVideo = asyncHandler(async(req,res)=>{
        const {title,description}=req.body

        if(
            [title,description].some((field) => !field?.trim())
        ){
            throw new ApiError(400,"all field are required")
        }

    const videoLocalPath = req.files?.video?.[0]?.path;
    const thumbnailLocalPath = req.files?.thumbnail?.[0]?.path;

    if(!videoLocalPath){
        throw new ApiError("video file is required")
    }
    if(!thumbnailLocalPath){
        throw new ApiError("thumbanail is required")
    }

    const uploadedVideo = await uploadOnCloudinary(videoLocalPath);
    const uploadedThumbnail = await uploadOnCloudinary(thumbnailLocalPath)

    if(!uploadVideo){
        throw new ApiError(500,"video upload failed")
    }

    if(!uploadedThumbnail){
        throw new ApiError(500,"thumbnail upload failed")
    }
      
    const video = await Video.create({
        title,
        description,
       videoUrl: uploadedVideo.secure_url,
            videoPublicId: uploadedVideo.public_id,

        thumbnail: uploadedThumbnail.secure_url,

        duration: uploadedVideo.duration,
            thumbnailPublicId: uploadedThumbnail.public_id,

        uploader: req.user._id,
        
    })

    const createVideo =await Video.findById(video._id).populate(
        "uploader", 
        "channelName avatar"
    );
        return res.status(201).json(

        new ApiResponse(

            201,

            createdVideo,

            "Video uploaded successfully"

        )

    );

    })
const getAllVideos = asyncHandler(async(req,res)=>{
    const {
        page =1,
        limit = 10,
        search = "",

    } = req.query;

    const query = {}
    if(search){
        query.title ={$regex:search, $options:"i"}
    }

    const videos = await Video.find(query)
    .populate("uploader", "channelName avatar")
    .sort({
        createdAt:-1
    })
    .skip((page - 1)*limit)
    .limit(Number(limit));

    const totalVideos = await Video.countDocuments(query);

   return res.status(200).json(

        new ApiResponse(

            200,

            {
                videos,
                totalVideos,
                currentPage: Number(page),
                totalPages: Math.ceil(
                    totalVideos / limit
                ),
            },

            "Videos fetched successfully"

        )

    );





})

const getVideoById = asyncHandler(async(req,res)=>{
const {videoId}= req.params;
if(!mongoose.Types.ObjectId.isvalid(videoId)){
    throw new ApiError(400,"invalid video id")
}

const video = await Video.findById(videoId)
.populate("uploader","channelName avatar email" )
if(!video){
    throw new ApiError(404,"video not found")
}
video.views += 1;
await video.save({
    validateBeforeSave:false
});
return res.status(200).json(
    new ApiResponse(
        200,
        video,
        "videos fetched successfully"
    )
);

});

const updateVideo = asyncHandler(async(req,res)=>{

    const{videoId}= req.params;
    if(!moongoose.Types.ObjectId.isvalid(videoId)){
        throw new ApiError(400,"invalid video id")
    }

    const video= await Video.findById(videoId)

    if(!video){
        throw new ApieError(404,"video not found")
    }
    if(video.uploader.toString()!== req.user._id.toString()){
        throw new ApiError(403,"you are not authorized to update this video")
    }

    if(req.file?.path){
        const thumbnail = await uploadOnCloudinary(req.file.path)
        if(!thumbnail){
            throw new ApiError(500,"thumbnail upload failed")
        }
    }
    video.thumbnail = thumbnail.secure_url;

if (title) {
    video.title = title;
}

if (description) {
    video.description = description;
}

if (category) {
    video.category = category;
}

if (typeof isPublished !== "undefined") {
    video.isPublished = isPublished;
}

video.title = title;
video.description = description;
video.thumbnail = thumbnail.secure_url;
await video.save();

return res.status(200).json(
    new ApiResponse(
        200,
        video,
        "Video updated successfully"
    )
);

})
const deleteVideo = asyncHandler(async(req,res)=>{
    const {videoId}=req.params;
    if(!mongoose.Types.ObjectId.isValid(videoId)){
        throw new ApiError(400,"invalid video id")
    }

    const video = await Video.findById(videoId)
    if(!video){
        throw new ApiError(400,"invalid video Id")
    }

if(video.uploader.toString()!== req.user._id.toString()){
    throw new ApiError(403,"you are not allowed to delete this video ")
}
await cloudinary.uploader.destroy(video.videoPublicId,{
    resource_type:"video"
})
await cloudinary.uploader.destroy(video.thumbnailPublicId)

await Video.findByIdAndDelete(videoId)
const deleteVideo = await Video.findByIdAndDelete(videoId);
if(!deleteVideo){
    throw new ApiError(404,"Video not found")
}

return res.status(200).json(
    new ApiResponse(
        200,
        {},
        "Video deleted successfully"
    )
)})
export { uploadVideo, getAllVideos, getVideoById, updateVideo, deleteVideo }