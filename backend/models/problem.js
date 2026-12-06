const mongoose = require('mongoose')

const problemSchema = mongoose.Schema({
    title : String,
    description : String,
    difficulty : {
        type : String,
        default:"Easy"
    },
    examples:[
        {
            input : String,
            output : String
        },
    ],
    constraints : [{
        type:String
    }],
    testCases: [
    {
      input: String,  
      output: String, 
    },
  ],
  boilerPlate : String,
  template : String,
  header  :String,
  topics : [
    {type : String}
  ]

},{timestamps : true})

module.exports = mongoose.model("problem",problemSchema)