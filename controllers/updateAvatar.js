import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

const updateAvatar = asyncHandler(async(req,res)=>{
    const avatarLocalpath = req.file?.path;

    if(!avatarLocalpath){
        throw new ApiError(400,"avatar file is required")
    }

    const avatar = await uploadOnCloudinary(avatarLocalpath)

    if(!avatar){
        throw new ApiError(400,"failed to load avatar")
    }

    const updatedUser = await User.findByIdAndUpdate(
        req.user._id,
        {
            
$set: {
    avatar: avatar.url
}        },
        {
            new:true,

        }
    ).select("-password -refreshToken")
return res.status(200).json(
        new ApiResponse(
            200,
            updateUser,
            "user avatar updated successfully"
        )
    )

})

export default updateAvatar