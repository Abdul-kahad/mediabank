const express = require("express")
const router = express.Router()
const upload = require('../middlewares/multer/multer')

const { uploadImage, uploadImages, uploadVedio } = require("../controllers/uploadmedia")

router.post('/image', upload.single('singleImage'), uploadImage)

router.post('/images', upload.array('multipleImages', 3), uploadImages)

router.post('/vedio', upload.single('vedio'), uploadVedio)

module.exports = router
