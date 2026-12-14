import mongoose from "mongoose";
import {genderEnum} from "../../common/enum/index.js"
const patientSchema = mongoose.Schema({
    firstName : {
        type : String,
        required : [true, 'you must enter First name'],
        trim : true,
        minlength : 2,
        maxlength : 25
    },
    lastName : {
        type : String,
        required : [true, 'you must enter Last name'],
        trim : true,
        minlength : 2,
        maxlength : 25
    },
    DOB : Date,
    gender : {
        type : Number,
        enum : Object.values(genderEnum)
    },
    phone : {
        type: String,
        trim : true
    },
    dermatologist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
},{
    timestamps: true,
    collection: 'Patient',
    toJSON: { virtuals: true }, 
    toObject: { virtuals: true },
})


patientSchema.virtual("patientName")
.set(function (value) {
    const parts = value?.trim().split(/\s+/) || [];

    const firstName = parts.shift();
    const lastName = parts.join(" ");

    this.set({ firstName, lastName });
})
.get(function () {
    return `${this.firstName} ${this.lastName}`;
});


const PatientModel = mongoose.models.Patient || mongoose.model("Patient", patientSchema)
export default PatientModel