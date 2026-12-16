
import mongoose from "mongoose";

const savedOutfitSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },

    items: {
      type: [String],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: "At least one outfit item is required"
      }
    },

    activity: {
      type: String,
      default: "Casual Outing"
    },

    weatherSnapshot: {
      temperature: Number,
      condition: String,
      humidity: Number
    }
  },
  {
    timestamps: true
  }
);

const SavedOutfit = mongoose.model(
  "SavedOutfit",
  savedOutfitSchema
);

export default SavedOutfit;
