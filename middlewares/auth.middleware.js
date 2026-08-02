import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

const verifyJWT = asyncHandler(async (req, res, next) => {

    // ==========================================
    // Step 1 : Get Token
    // ==========================================
    const token =
        req.cookies?.accessToken ||
        req.header("Authorization")?.replace("Bearer ", "");

    // ==========================================
    // Step 2 : Check Token Exists
    // ==========================================
    if (!token) {
        throw new ApiError(401, "Unauthorized request");
    }

    // ==========================================
    // Step 3 : Verify JWT Token
    // ==========================================
    const decodedToken = jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET
    );

    // ==========================================
    // Step 4 : Find User
    // ==========================================
    const user = await User.findById(decodedToken._id).select(
        "-password -refreshToken"
    );

    // ==========================================
    // Step 5 : Check User Exists
    // ==========================================
    if (!user) {
        throw new ApiError(401, "Invalid Access Token");
    }

    // ==========================================
    // Step 6 : Attach User To Request
    // ==========================================
    req.user = user;
    next();
});

export default verifyJWT;