const mongoose = require ("mongoose");
const clozeSchema = new mongoose.Schema({
    questionText : {type:String, required : true},
    image : {type: String },
    blanks : [
        {
            index : {type: Number, required : true},
            correctAnswer : {type:String, required : true}
        }
    ]
},{timestamps:true});

module.exports = mongoose.model("Cloze", clozeSchema);