import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema(
    {
        content: {
            type: String,
            required: true,
            trim: true,
            maxlength: [1000, "Comment cannot exceed 1000 characters"],
        },

        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        video: {
            type: Schema.Types.ObjectId,
            ref: "Video",
            required: true,
        },

        isEdited: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

commentSchema.index({
    video: 1,
    createdAt: -1,
});

const Comment = mongoose.model("Comment", commentSchema);

export default Comment;