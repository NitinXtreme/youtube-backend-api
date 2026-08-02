import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/**
 * User Schema
 * Stores user profile, authentication details,
 * subscriptions and watch history.
 */
const userSchema = new Schema(
  {
    // User's unique channel name
    channelName: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      lowercase: true,
    },

    // Indian mobile number
    phone: {
      type: String,
      required: true,
      trim: true,
      match: [/^[0-9]{10}$/, "Invalid Phone Number"],
    },

    // User email
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid Email"],
    },

    // Hashed password
    password: {
      type: String,
      required: true,
      minlength: [12, "Password must be at least 12 characters."],
    },

    // Profile image URL
    avatar: {
      type: String,
      required: true,
    },

    // Users who subscribed to this channel
    subscribers: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Channels subscribed by current user
    subscribedChannels: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // User Role
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // Email verification status
    isVerified: {
      type: Boolean,
      default: false,
    },

    // Stores latest refresh token
    refreshToken: {
      type: String,
    },

    // User bio
    description: {
      type: String,
      default: "",
    },

    // Previously watched videos
    watchHistory: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],

    // Last successful login time
    lastLogin: {
      type: Date,
    },

    // Block status
    isBlocked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Hash password before saving
 * Executes only when password is modified.
 */
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 12);

  return next();
});

/**
 * Compare entered password with hashed password.
 *
 * @param {string} password
 * @returns {Promise<boolean>}
 */
userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};

/**
 * Generate JWT Access Token
 * Used for authenticating protected routes.
 */
userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      _id: this._id,
      email: this.email,
      role: this.role,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
    }
  );
};

/**
 * Generate JWT Refresh Token
 * Used to issue a new access token after expiry.
 */
userSchema.methods.generateRefreshToken = function () {
  return jwt.sign(
    {
      _id: this._id,
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
    }
  );
};

const User = mongoose.model("User", userSchema);

export default User;