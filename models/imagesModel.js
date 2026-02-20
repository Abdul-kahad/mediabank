const mongoose = require("mongoose")

const imagesSchema = mongoose.Schema({
  multipleImages: {
    type: [String],
    default: []
  }
},{
  timestamps: true
})

module.exports = mongoose.model('MultipleImages', imagesSchema)