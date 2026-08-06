import mongoose, { Schema } from "mongoose";

const playlistSchema = new Schema(
    {
        // Playlist Name
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: [100, "Playlist name cannot exceed 100 characters"],
        },

        // Playlist Description
        description: {
            type: String,
            default: "",
            trim: true,
            maxlength: [500, "Description cannot exceed 500 characters"],
        },

        // Playlist Owner
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        // Videos
        videos: [
            {
                type: Schema.Types.ObjectId,
                ref: "Video",
            },
        ],

        // Public / Private
        isPublic: {
            type: Boolean,
            default: true,
        },

        // Playlist Thumbnail
        thumbnail: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

// Fetch all playlists of a user quickly
playlistSchema.index({
    owner: 1,
});

// Search playlists by name
playlistSchema.index({
    name: "text",
});

const Playlist = mongoose.model(
    "Playlist",
    playlistSchema
);

export default Playlist;