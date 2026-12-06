const mongoose = require('mongoose')

mongoose.connect("mongodb://127.0.0.1:27017/code5")

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
    submissions: {
  type: [
    {
      problem: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "problem" 
      },
      code: String
    }
  ],
  default: []
}

  },
  { timestamps: true }
);

module.exports = mongoose.model("user",userSchema)