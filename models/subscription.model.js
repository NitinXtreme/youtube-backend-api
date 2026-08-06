import mongoose, { Schema } from "mongoose";

const subscriptionSchema = new Schema(
    {
        // User who subscribed
        subscriber: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        // Channel that is being subscribed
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

subscriptionSchema.pre("validate", function (next) {

    if (
        this.subscriber &&
        this.channel &&
        this.subscriber.equals(this.channel)
    ) {
        return next(
            new Error("You cannot subscribe to your own channel")
        );
    }

    next();
});


subscriptionSchema.index(
    {
        subscriber: 1,
        channel: 1,
    },
    {
        unique: true,
    }
);


subscriptionSchema.index({
    channel: 1,
});

// Used to fetch all channels subscribed by a user
subscriptionSchema.index({
    subscriber: 1,
});

const Subscription = mongoose.model(
    "Subscription",
    subscriptionSchema
);

export default Subscription;