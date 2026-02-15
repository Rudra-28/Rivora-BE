const mongoose = require('mongoose');

const profile_schema= mongoose.Schema({
    name:{type:String, 
            required:true,
        },
    email:{type: String, 
        required:true,
         },
});

module.exports= mongoose.model("Profile", profile_schema);
