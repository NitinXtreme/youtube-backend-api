import express from "express";
import cookieParser from "cookie-parser";

import userRouter from "./routes/user.route.js";
import videoRouter from "./routes/video.routes.js";
import commentRouter from "./routes/comment.route.js";
import subscriptionRouter from "./routes/subscription.route.js";
import playlistRouter from "./routes/playlist.route.js";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/videos", videoRouter);
app.use("/api/v1/comments", commentRouter);
app.use(
    "/api/v1/subscriptions",
    subscriptionRouter
);
app.use(
    "/api/v1/playlists",
    playlistRouter
);
// Server
app.listen(process.env.PORT, () => {
    console.log(
        `Server is running at http://localhost:${process.env.PORT}`
    );
});

export { app };