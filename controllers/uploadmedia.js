const SingleImage = require('../models/imageModel')
const MultipleImages = require('../models/imagesModel')
const Vedio = require('../models/vedioModel')

const uploadImage = async(req, res) => {
  try {
    // console.log('File: ',req.file)
    const singleImage = req.file?.path
    if(!singleImage) return res.status(400).json({message: 'No file uploaded'})
    
    const newFile = new SingleImage({singleImage: singleImage})
    await newFile.save()
    res.status(201).json({
      message: 'Image uploaded succesfully',
      file: newFile
    })

  } catch (error) {
    console.log(`Internal or server error: ${error}`)
    res.status(500).json({message: `Internal or server uploading image: ${error}`})
  }
}

const uploadImages = async(req, res) => {
  try {
    const multipleImages = req.files
    if(multipleImages.length === 0) return res.status(400).json({message: 'No file uploaded'})
    
    const multipath = multipleImages.map(file => file?.path)

    const newFiles = MultipleImages({
      multipleImages: multipath
    })
    await newFiles.save()
    res.status(201).json({
      message: 'Images uploaded successfully',
      file: newFiles
    })
  } catch (error) {
    console.log(`Internal or server error: ${error}`)
    res.status(500).json({message: `Internal or server uploading images: ${error}`})
  }
}

const uploadVedio = async(req, res) => {
  try {
    const vedio = req.file?.path
    if(!vedio) return res.status(400).json({message: 'No file uploaded'})
    
    const newFile = new Vedio({vedio: vedio})
    await newFile.save()
    res.status(201).json({
      message: 'Vedio uploaded succesfully',
      file: newFile
    })
    
  } catch (error) {
    console.log(`Internal or server error: ${error}`)
    res.status(500).json({message: `Internal or server uploading vedio: ${error}`})
  }
}

module.exports = { 
  uploadImage,
  uploadImages,
  uploadVedio
}