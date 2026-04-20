const express = require("express");
const multer = require("multer");
const musicController = require("../controllers/music.controller");
const authMiddleware = require("../middlewares/artist.middleware");

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express();

router.post("/upload", upload.single("music"), authMiddleware.authArtist, musicController.createMusic);
router.post("/add-to-album", authMiddleware.authArtist, musicController.addToAlbum);

module.exports = router;
