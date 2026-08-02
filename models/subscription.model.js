import mongoose, { Schema } from "mongoose";

const subscriptionSchema = new Schema(
  {
    // User who subscribed
    subscriber: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Channel being subscribed
    channel: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate subscriptions
subscriptionSchema.index(
  { subscriber: 1, channel: 1 },
  { unique: true }
);

const Subscription = mongoose.model(
  "Subscription",
  subscriptionSchema
);

export default Subscription;