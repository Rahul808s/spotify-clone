const { ImageKit } = require("@imagekit/nodejs");

const imageKitClient = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(file) {
  const result = await imageKitClient.files.upload({
    file,
    fileName: "music_" + Date.now(),
    folder: "/music/uploaded_music",
  });

  return result;
}

module.exports = { uploadFile };