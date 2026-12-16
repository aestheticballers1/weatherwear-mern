
import SavedOutfit from "../models/SavedOutfit.js";

// --------------------------------------------------
// 1. Save a new outfit
// POST /api/outfits
// --------------------------------------------------

export const saveOutfit = async (req, res) => {
  try {
    const {
      title,
      items,
      activity,
      weatherSnapshot,
    } = req.body;

    const outfit = await SavedOutfit.create({
      userId: req.userId,
      title,
      items,
      activity: activity || "Casual Outing",
      weatherSnapshot,
    });

    return res.status(201).json({
      success: true,
      message: "Outfit saved successfully.",
      data: outfit,
    });
  } catch (error) {
    console.error("Save outfit error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save outfit.",
    });
  }
};

// --------------------------------------------------
// 2. Get all outfits belonging to logged-in user
// GET /api/outfits
// --------------------------------------------------

export const getSavedOutfits = async (req, res) => {
  try {
    const outfits = await SavedOutfit.find({
      userId: req.userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: outfits.length,
      data: outfits,
    });
  } catch (error) {
    console.error("Get outfits error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve saved outfits.",
    });
  }
};

// --------------------------------------------------
// 3. Get one outfit belonging to logged-in user
// GET /api/outfits/:id
// --------------------------------------------------

export const getSavedOutfitById = async (req, res) => {
  try {
    const outfit = await SavedOutfit.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!outfit) {
      return res.status(404).json({
        success: false,
        message: "Saved outfit not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: outfit,
    });
  } catch (error) {
    console.error("Get outfit by ID error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve saved outfit.",
    });
  }
};

// --------------------------------------------------
// 4. Delete one outfit belonging to logged-in user
// DELETE /api/outfits/:id
// --------------------------------------------------

export const deleteSavedOutfit = async (req, res) => {
  try {
    const outfit = await SavedOutfit.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!outfit) {
      return res.status(404).json({
        success: false,
        message: "Saved outfit not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Outfit deleted successfully.",
    });
  } catch (error) {
    console.error("Delete outfit error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete saved outfit.",
    });
  }
};
