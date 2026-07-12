import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
    houseName : {
        type : String,
    },

    streetName : {
        type : String,
        required : true
    },

    city : {
        type : String,
        required : true
    },

    pincode : {
        type : String,
        required : true
    }
})

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true,
        lowercase : true
    },

    email : {
        type : String,
        required : true,
        unique : true,
        lowercase : true
    },

    password : {
        type : String,
        required: true,
    },

    address : {
        type : [addressSchema]
    }

} , {timestamps : true});

export const User = mongoose.model("User" , userSchema);