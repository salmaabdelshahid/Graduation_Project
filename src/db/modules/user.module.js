import mongoose from "mongoose";
import {genderEnum, providerEnum, roleEnum} from "../../common/enum/index.js"
const userSchema = mongoose.Schema({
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
    email : {
        type : String,
        required : true,
        unique: true,
        lowercase : true,
        trim: true
    },
    password : {
        type : String,
        required : function(){
            return this.provider == providerEnum.SYSTEM
        },
    },
    DOB : Date,
    gender : {
        type : Number,
        enum : Object.values(genderEnum),
        default : genderEnum.male
    },
    role:{
        type : Number,
        enum : Object.values(roleEnum),
        default : roleEnum.USER
    },
    provider:{
        type : Number,
        enum : Object.values(providerEnum),
        default : providerEnum.SYSTEM
    },
    image: String,
    phone : String,
    confirmEmail : Date,
    isVerified : {
        type : Boolean,
        required : function(){
            return this.role == roleEnum.USER
        },
        default : false
    }
},{
    timestamps: true,
    collection: 'User',
    toJSON: { virtuals: true }, 
    toObject: { virtuals: true },
})


userSchema.virtual("username").set(function (value) {
    const [firstName, lastName] = value?.split(" ") || [];
    this.set({ firstName, lastName })
}).get(function () {
    return `${this.firstName} ${this.lastName}`
})


const UserModel = mongoose.models.User || mongoose.model("User", userSchema)
export default UserModel