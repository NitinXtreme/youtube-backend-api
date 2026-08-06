import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";

import {
    toggleSubscription,
    getSubscribersCount,
    getSubscribedChannels,
} from "../controllers/subscription.controller.js";

const router = Router();

// Subscribe / Unsubscribe
router.post(
    "/:channelId",
    verifyJWT,
    toggleSubscription
);

// Get Subscriber Count
router.get(
    "/:channelId/subscribers",
    getSubscribersCount
);

// Get My Subscribed Channels
router.get(
    "/channels",
    verifyJWT,
    getSubscribedChannels
);

export default router;