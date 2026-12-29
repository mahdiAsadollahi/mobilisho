import mongoose from "mongoose";

const { Schema, model, models } = mongoose;

const otpSchema = new Schema(
  {
    phone: {
      type: String,
      required: true,
      trim: true,
    },

    codeHash: {
      type: String,
      required: true,
      select: false,
    },

    purpose: {
      type: String,
      enum: ["REGISTER", "LOGIN", "RESET_PASSWORD"],
      required: true,
    },

    attempts: {
      type: Number,
      default: 0,
      min: 0,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    verifiedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

otpSchema.index({ phone: 1, purpose: 1 }, { unique: true });

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const OTP = models.OTP || model("OTP", otpSchema);

export default OTP;
