const mongoose  = require("mongoose");

const categorizeSchema = new mongoose.Schema({
    questionText : { type : String, required : true},
    image : { type : String},
    categories :[
        {
            name : { type : String , required : true},
            items :[ { type : String , required : true}]
        }
    ]
},{timestamps  :  true});

module.exports = mongoose.model("Categorize", categorizeSchema);