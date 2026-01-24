const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    role : {
        type : String,
        require :[true,'role is require'],
        enum : ['admin','oragnization','user','hospital']
    },
    name : {
        type : String,
        require : function(){
            if(this.role === 'user'|| this.role === 'admin'){
               return true 
            }
            return false

        }

    },

    oragnizationName:{
        type:String,
        required:function(){
            if(this.role == 'organization'){
                return true
            }
            return false
        }
    },

    hospitalName:{
        type : String,
        required : function(){
            if(this.role == 'hospital'){
                return true
            }
                return false
        }
    },
    email:{
        type : String,
        require :[true,'email is require'],
        unique : true
    },

    password :{
        type : String,
        require :[true,'password is require'],
        unique : true

    },

    website : {
        type : String,
    },

    address : {
        type : String,
        require :[true,'address  is require']
    },

    phone : {
        type : String,
        require :[true,'phone number  is require']
    },






}, {timestamps : true});

module.exports = mongoose.model('user',userSchema)