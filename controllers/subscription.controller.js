import Subscription from "../models/subscription.model.js";
import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

// ==========================================
// Toggle Subscription
// ==========================================

const toggleSubscription = asyncHandler(async (req, res) => {

    // ==========================================
    // Step 1 : Get Channel Id
    // ==========================================
    const { channelId } = req.params;

    // ==========================================
    // Step 2 : Check Channel Exists
    // ==========================================
    const channel = await User.findById(channelId);

    if (!channel) {
        throw new ApiError(404, "Channel not found");
    }

    // ==========================================
    // Step 3 : Prevent Self Subscription
    // ==========================================
    if (req.user._id.toString() === channelId) {
        throw new ApiError(
            400,
            "You cannot subscribe to your own channel"
        );
    }

    // ==========================================
    // Step 4 : Check Existing Subscription
    // ==========================================
    const existingSubscription = await Subscription.findOne({
        subscriber: req.user._id,
        channel: channelId,
    });

    // ==========================================
    // Step 5 : Unsubscribe
    // ==========================================
    if (existingSubscription) {

        await Subscription.findByIdAndDelete(
            existingSubscription._id
        );

        return res.status(200).json(
            new ApiResponse(
                200,
                {
                    subscribed: false,
                },
                "Channel unsubscribed successfully"
            )
        );
    }

    // ==========================================
    // Step 6 : Subscribe
    // ==========================================
    await Subscription.create({
        subscriber: req.user._id,
        channel: channelId,
    });

    // ==========================================
    // Step 7 : Response
    // ==========================================
    return res.status(201).json(
        new ApiResponse(
            201,
            {
                subscribed: true,
            },
            "Channel subscribed successfully"
        )
    );

});

// ==========================================
// Get Subscribers Count
// ==========================================

const getSubscribersCount = asyncHandler(async (req, res) => {

    const { channelId } = req.params;

    const channel = await User.findById(channelId);

    if (!channel) {
        throw new ApiError(404, "Channel not found");
    }

    const totalSubscribers = await Subscription.countDocuments({
        channel: channelId,
    });

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                totalSubscribers,
            },
            "Subscribers fetched successfully"
        )
    );

});

// ==========================================
// Get Subscribed Channels
// ==========================================

const getSubscribedChannels = asyncHandler(async (req, res) => {

    const subscriptions = await Subscription.find({
        subscriber: req.user._id,
    }).populate(
        "channel",
        "channelName avatar"
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            subscriptions,
            "Subscribed channels fetched successfully"
        )
    );

});

export {
    toggleSubscription,
    getSubscribersCount,
    getSubscribedChannels,
};