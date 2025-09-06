const Feature = require("../../models/Feature");
const fs = require("fs");
const path = require("path");

// Add this new function for handling feature image uploads
const handleFeatureImageUpload = async (req, res) => {
  try {
    console.log("=== FEATURE IMAGE UPLOAD START ===");
    console.log("File received:", req.file);

    if (!req.file) {
      console.log("No file in request");
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    console.log("File details:", {
      originalname: req.file.originalname,
      filename: req.file.filename,
      path: req.file.path,
      size: req.file.size
    });

    // Create the URL for accessing the uploaded image
    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    console.log("Feature image uploaded successfully:", imageUrl);

    res.status(200).json({
      success: true,
      result: {
        url: imageUrl,
        filename: req.file.filename,
        originalname: req.file.originalname,
        size: req.file.size
      }
    });
  } catch (error) {
    console.log("=== ERROR IN FEATURE IMAGE UPLOAD ===");
    console.log("Error:", error);
    console.log("Error message:", error.message);
    res.status(500).json({
      success: false,
      message: "Error occurred: " + error.message,
    });
  }
};

const addFeatureImage = async (req, res) => {
  try {
    const { image } = req.body;

    console.log(image, "image");

    const featureImages = new Feature({
      image,
    });

    await featureImages.save();

    res.status(201).json({
      success: true,
      data: featureImages,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occurred!",
    });
  }
};

const getFeatureImages = async (req, res) => {
  try {
    const images = await Feature.find({});

    res.status(200).json({
      success: true,
      data: images,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occurred!",
    });
  }
};

const deleteFeatureImage = async (req, res) => {
  try {
    console.log("=== DELETE FEATURE IMAGE START ===");
    console.log("Request params:", req.params);
    console.log("ID to delete:", req.params.id);

    const { id } = req.params;

    // Find the feature image to get the file path
    const featureImage = await Feature.findById(id);
    console.log("Found feature image:", featureImage);

    if (!featureImage) {
      console.log("Feature image not found in database");
      return res.status(404).json({
        success: false,
        message: "Feature image not found",
      });
    }

    // Extract filename from URL and delete the physical file
    if (featureImage.image) {
      const filename = featureImage.image.split('/uploads/')[1];
      console.log("Filename to delete:", filename);

      if (filename) {
        const filePath = path.join(__dirname, '../../uploads', filename);
        console.log("File path:", filePath);

        // Delete the file if it exists
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
          console.log("Physical file deleted:", filename);
        } else {
          console.log("Physical file not found:", filePath);
        }
      }
    }

    // Delete from database
    await Feature.findByIdAndDelete(id);
    console.log("Deleted from database successfully");

    res.status(200).json({
      success: true,
      message: "Feature image deleted successfully",
    });
  } catch (e) {
    console.log("=== ERROR IN DELETE ===");
    console.log("Error:", e);
    res.status(500).json({
      success: false,
      message: "Some error occurred: " + e.message,
    });
  }
};

// Single correct export with all functions
module.exports = {
  addFeatureImage,
  getFeatureImages,
  handleFeatureImageUpload,
  deleteFeatureImage
};