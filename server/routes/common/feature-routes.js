const express = require("express");
const { upload } = require("../../helpers/upload");

const {
  addFeatureImage,
  getFeatureImages,
  handleFeatureImageUpload,
  deleteFeatureImage,
} = require("../../controllers/common/feature-controller");

const router = express.Router();

console.log("Feature routes being registered..."); // Add this debug line

router.post("/upload-image", upload.single("my_file"), handleFeatureImageUpload);
router.post("/add", addFeatureImage);
router.get("/get", getFeatureImages);
router.delete("/delete/:id", deleteFeatureImage);

console.log("Delete route registered: DELETE /delete/:id"); // Add this debug line

module.exports = router;