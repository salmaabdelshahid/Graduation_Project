import mongoose from "mongoose";
import { classesEnum } from "../../common/enum/index.js";

const probabilityItemSchema = new mongoose.Schema(
  {
    class: {
      type: String,
      enum: Object.values(classesEnum),
      required: true,
    },
    probability: {
      type: Number,
      required: true,
      min: 0,
      max: 1
    },
  },
  { _id: false }
);

const aiPredictionSchema = new mongoose.Schema(
  {
    case: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Case",
      required: true,
      unique: true,
    },
    probabilities: {
      type: [probabilityItemSchema],
      required: true,
    //   validate: {
    //     validator: (arr) => Array.isArray(arr) && arr.length == 7,
    //     message: "probabilities must contain 7 items",
    //   },
    },
    gradcam_url: {
      type: String,
      trim: true,
      default: null,
    },
    model_version: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
    collection: "AIPrediction",
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

function getTopPrediction(probabilities) {
  if (!Array.isArray(probabilities) || probabilities.length === 0) {
    return null;
  }

  return probabilities.reduce((best, current) =>
    current.probability > best.probability ? current : best
  );
}

aiPredictionSchema.virtual("predictedClass").get(function () {
  const top = getTopPrediction(this.probabilities);
  return top ? top.class : null;
});

aiPredictionSchema.virtual("confidenceScore").get(function () {
  const top = getTopPrediction(this.probabilities);
  return top ? top.probability : null;
});

const aiPredictionModel =
  mongoose.models.AIPrediction ||
  mongoose.model("AIPrediction", aiPredictionSchema);

export default aiPredictionModel;