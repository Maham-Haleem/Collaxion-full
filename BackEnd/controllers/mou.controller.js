import MoU from "../models/mou.model.js";

// GET all MoUs
export const getAllMoUs = async (req, res) => {
  try {
    const mous = await MoU.find().sort({ createdAt: -1 });
    res.json(mous);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE MoU
export const createMoU = async (req, res) => {
  try {
    const mou = new MoU(req.body);
    await mou.save();
    res.status(201).json(mou);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE status
export const updateStatus = async (req, res) => {
  try {
    const { status, category } = req.body;

    const updated = await MoU.findByIdAndUpdate(
      req.params.id,
      { status, category },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "MoU not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE MoU (for activating draft)
export const updateMoU = async (req, res) => {
  try {
    const updated = await MoU.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "MoU not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE MoU
export const deleteMoU = async (req, res) => {
  try {
    const deleted = await MoU.findByIdAndDelete(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({ message: "MoU not found" });
    }

    res.json({ message: "MoU deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD signature
export const addSignature = async (req, res) => {
  try {
    const { 
      industrySignatureImage, 
      industrySignatoryName,
      universitySignatureImage, 
      universitySignatoryName 
    } = req.body;

    const updateData = {};
    
    if (industrySignatureImage) {
      updateData.industrySignatureImage = industrySignatureImage;
    }
    if (industrySignatoryName) {
      updateData.industrySignatoryName = industrySignatoryName;
    }
    if (universitySignatureImage) {
      updateData.universitySignatureImage = universitySignatureImage;
    }
    if (universitySignatoryName) {
      updateData.universitySignatoryName = universitySignatoryName;
    }

    const updated = await MoU.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "MoU not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};