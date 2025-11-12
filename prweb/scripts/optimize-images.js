const imagemin = require('imagemin');
const imageminMozjpeg = require('imagemin-mozjpeg');
const imageminPngquant = require('imagemin-pngquant');

(async () => {
  try {
    const files = await imagemin(['webapp/mimes/images/*.{jpg,jpeg,png}'], {
      destination: 'dist/mimes/images',
      plugins: [
        imageminMozjpeg({ quality: 75 }),
        imageminPngquant({ quality: [0.6, 0.8] })
      ]
    });
    console.log(`Optimized ${files.length} images.`);
  } catch (error) {
    console.error('Image optimization failed:', error);
  }
})();