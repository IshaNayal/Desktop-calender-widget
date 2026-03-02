const sharp = require('sharp');
const fs = require('fs');

async function compressImage() {
  try {
    const buffer = await sharp('assets/p13.png')
      .resize(600, 800, { fit: 'inside' })
      .png({ compressionLevel: 9 })
      .toBuffer();
    fs.writeFileSync('assets/p13.png', buffer);
    console.log('Image compressed');
  } catch (error) {
    console.error(error);
  }
}

compressImage();