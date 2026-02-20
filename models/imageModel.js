const mongoose = require("mongoose")

const imageSchema = mongoose.Schema({
  singleImage:{
    type: String,
    default: null
  }
},{
  timestamps: true
})

module.exports = mongoose.model('SingleImage', imageSchema)