import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import uploadOnCloudinary from "../utils/cloudinary.js";
import jwt from "jsonwebtoken";

const registerUser = asyncHandler(async (req, res) => {

    // Step 1 : Get data from request body
    const { channelName, email, password } = req.body;

    // Step 2 : Validate Fields
    if ([channelName, email, password].some((field) => !field?.trim())) {
        throw new ApiError(400, "All fields are required");
    }

    // Step 3 : Check Existing User
    const existedUser = await User.findOne({
        $or: [{ email }, { channelName }],
    });

    if (existedUser) {
        throw new ApiError(409, "User already exists");
    }

    // Step 4 : Get Avatar Local Path
    const avatarLocalPath = req.file?.avatar?.[0]?.path;

    if (!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is required");
    }

    // Step 5 : Upload Avatar on Cloudinary
    const avatar = await uploadOnCloudinary(avatarLocalPath);

    if (!avatar) {
        throw new ApiError(500, "Failed to upload avatar");
    }

    // Step 6 : Create User
    const user = await User.create({
        channelName,
        email,
        password,
        avatar: avatar.secure_url,
    });

    // Step 7 : Remove Sensitive Fields
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    );

    if (!createdUser) {
        throw new ApiError(
            500,
            "Something went wrong while registering user"
        );
    }

    // Step 8 : Send Response
    return res.status(201).json(
        new ApiResponse(
            201,
            createdUser,
            "User registered successfully"
        )
    );
});
const loginUser = asyncHandler(async (req, res) => {

    // Step 1 : Get Data
    const { email, password } = req.body;

    // Step 2 : Validate Data
    if ([email, password].some((field) => !field?.trim())) {
        throw new ApiError(400, "All fields are required");
    }

    // Step 3 : Find User
    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Step 4 : Check Password
    const isPasswordCorrect = await user.isPasswordCorrect(password);

    if (!isPasswordCorrect) {
        throw new ApiError(401, "Invalid email or password");
    }

    // Step 5 : Generate Tokens
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    // Step 6 : Save Refresh Token
    user.refreshToken = refreshToken;

    await user.save({
        validateBeforeSave: false,
    });

    // Step 7 : Remove Sensitive Fields
    const loggedInUser = await User.findById(user._id).select(
        "-password -refreshToken"
    );

    // Step 8 : Cookie Options
    const options = {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
    };

    // Step 9 : Send Response
    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new ApiResponse(
                200,
                {
                    user: loggedInUser,
                    accessToken,
                    refreshToken,
                },
                "User logged in successfully"
            )
        );
});
const logoutUser = asyncHandler(async (req, res) => {

    /**
     * Step 1 : Remove Refresh Token From Database
     */
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshToken: 1,
            },
        },
        {
            new: true,
        }
    );

    /**
     * Step 2 : Cookie Options
     */
    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    };

    /**
     * Step 3 : Clear Cookies
     */
    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(
            new ApiResponse(
                200,
                {},
                "User logged out successfully"
            )
        );
});
const refreshAccessToken =asyncHandler(async(req,res)=>{
    const incomingRefreshToken = req.cookies?.refreshToken ||
                                 req.body?.refreshToken;
    if(!incomingRefreshToken){
        throw new ApiError(401,"refresh token is required")
    }
    const decodedToken = jwt.verify(
        incomingRefreshToken,process.env.REFRESH_TOKEN_SECRET
    )
    const user = await User.findById(decodedToken._id)
    if(!user){
        throw new ApiError(401,"Invalid refresh token")
    }
    if(!incomingRefreshToken !== user.refreshToken){
        throw new ApiError(401,"Invalid refresh Token or used refresh token")
    }
    const accessToken = user.generateAccessToken()
    const refreshToken = user.generateRefreshToken()

    user.refreshToken= refreshToken;
    await user.save({
        validateBeforeSave:false
    });
    const options= {
        httpOnly:true,
        secure:process.env.NODE_ENV==="Production",
        sameSite:"strict"

              

    };

    return res.status(200).cookie(accessToken,"accessToken", options).cookie(refreshToken,"refreshToken",options).json(new ApiResponse(200,{accessToken,refreshToken},"access token refreshed successfully"));
})
const getCurrentUser = asyncHandler(async (req, res) => {

 
    return res.status(200).json(
        new ApiResponse(
            200,
            req.user,
            "Current user fetched successfully"
        )
    );
});
const changeCurrentPassword = asyncHandler(async(req,res)=>{

    const {oldPassword, newPassword}= req.body;
    if([oldPassword,newPassword].some((feild)=>!feild?.trim())){
        throw new ApiError(401,"All feilds are required")
    }

    const user = await User.findById(req.user._id)
    
    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword)
        if(!isPasswordCorrect){
            throw new ApiError(401,"old password is incorrect")
        }

    user.password = newPassword;
    await user.save();

    return res.status(200).json(new ApiResponse(200,{},"Password changed succcessfully"))

    

})
const updateAccount = asyncHandler(async(req,res)=>{

const {email,channelName,phone}= req.body
if([email,channelName,phone].some((feild)=>feild?.trim())){
    throw new ApiError(400,"All feilds are required")
}
if(!channelName || !email){
    throw new ApiError(400,"invalid channelName or email")
}

const alreadyExitEmail = await User.findOne({
    channelName,
    _id: {
    $ne: req.user._id
}
})

if(alreadyExitEmail){
    throw new ApiError(409,"email already exit")
}

const alreadyExitChannelName = await User.findOne({
    email,
    _id: {
    $ne: req.user._id
}   
})

const user = await User.findByIdAndUpdate(
    req.user._id,
    {
        $set:{
            channelName,
            email,
            phone
        }
    },
    {
        new:true,
    }
).select("-password - refreshToken");


return res.status(200).json(new ApiResponse(200,user,"User account update successfully"))

});

export { registerUser, loginUser, logoutUser ,refreshAccessToken , getCurrentUser , changeCurrentPassword, updateAccount};