import mongoose, { Schema } from "mongoose";

const videoSchema = new Schema(
  {
    // Video Title
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    // Video Description
    description: {
      type: String,
      required: true,
      trim: true,
    },

    // Cloudinary Video URL
    videoUrl: {
      type: String,
      required: true,
    },

    // Thumbnail URL
    thumbnail: {
      type: String,
      required: true,
    },

    // Duration in seconds
    duration: {
      type: Number,
      required: true,
      min: 0,
    },

    // Total Views
    views: {
      type: Number,
      default: 0,
    },

    // Video Owner / Uploader
    uploader: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Users who liked the video
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Video Category
    category: {
      type: String,
      default: "General",
      trim: true,
    },

    // Search Tags
    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    // Publish Status
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Video = mongoose.model("Video", videoSchema);

export default Video;