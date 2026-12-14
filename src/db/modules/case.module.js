import mongoose from "mongoose";
import {genderEnum, statusEnum} from "../../common/enum/index.js"
const caseSchema = mongoose.Schema({
    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Patient",
        required: true
    },
    image_url : {
        type : String,
        required : true,
    },
    lesion_location: { 
        type: String, 
        required: true, 
        trim: true },
    doctor_final_diagnosis: { 
        type: String, 
        trim: true,
        default: null },
    doctor_notes: { 
        type: String,
        trim: true,
        default: '' },
    status: {
      type: Number,
      enum: Object.values(statusEnum),
      default: statusEnum.PENDING,
    }
},{
    timestamps: true,
    collection: 'Case',
    toJSON: { virtuals: true }, 
    toObject: { virtuals: true },
})





const caseModel = mongoose.models.Case || mongoose.model("Case", caseSchema)
export default caseModel