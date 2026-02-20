const multer = require("multer")
const cloudinary = require('../cloudinary/cloudinary')
const { CloudinaryStorage } = require("multer-storage-cloudinary")

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params:{
    folder: 'media_files',
    allowed_formats: ['jpg', 'jpeg', 'png', 'mp4'],
    resource_type: 'auto'
  }
})

const upload = multer({storage})

module.exports = upload