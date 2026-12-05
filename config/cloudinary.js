const cloudinary = require('cloudinary').v2

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

/**
 * @param {Buffer} buffer
 * @returns {Promise<import('cloudinary').UploadApiResponse>}
 */
function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder: process.env.CLOUDINARY_FOLDER, allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'] }, (error, result) => {
      if (error) return reject(error)
      resolve(result)
    })
    stream.end(buffer)
  })
}

function deleteFromCloudinary(publicId) {
  return cloudinary.uploader.destroy(publicId)
}
module.exports = { uploadToCloudinary, deleteFromCloudinary }
