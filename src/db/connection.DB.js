import mongoose from "mongoose";
import myConfig from "../config/config.services.js";
import UserModel from "./modules/user.module.js";
import PatientModel from "./modules/patient.module.js";
import CaseModel from "./modules/case.module.js";
import AIPredictionModel from "./modules/aiPrediction.module.js";

export const connectDB = async (app) => {
  try {
    await mongoose.connect(myConfig.urlDB);

    await Promise.all([
      UserModel.syncIndexes(),
      PatientModel.syncIndexes(),
      CaseModel.syncIndexes(),
      AIPredictionModel.syncIndexes(),
    ]);

    console.log("DB connected");
    app.listen(myConfig.port, () => {
      console.log(`Server running on port ${myConfig.port}`);
    });
  } catch (error) {
    console.error("DB not connected:", error.message);
  }
};