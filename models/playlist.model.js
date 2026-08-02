import mongoose, { Schema } from "mongoose";

const playlistSchema = new Schema(
  {
    // Playlist Name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Playlist Description
    description: {
      type: String,
      default: "",
      trim: true,
    },

    // Playlist Owner
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Videos inside playlist
    videos: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],

    // Public / Private Playlist
    isPublic: {
      type: Boolean,
      default: true,
    },

    // Playlist Thumbnail (Optional)
    thumbnail: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Playlist = mongoose.model("Playlist", playlistSchema);

export default Playlist;