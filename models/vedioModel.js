const mongoose = require("mongoose");

const vedioSchema = mongoose.Schema({
  vedio:{
    type: String,
    default: null
  }
},{
  timestamps: true
})

module.exports = mongoose.model('Vedio', vedioSchema)