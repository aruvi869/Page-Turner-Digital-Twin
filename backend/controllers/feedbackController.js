const Feedback = require('../models/feedbackModel');

// @desc    Create new feedback
// @route   POST /api/feedback
// @access  Public
const createFeedback = async (req, res) => {
  try {
    const { userId, name, feedback } = req.body;

    if (!name || !feedback) {
      return res.status(400).json({ message: 'Name and feedback are required' });
    }

    const newFeedback = new Feedback({
      userId: userId || undefined,
      name,
      feedback,
    });

    await newFeedback.save();

    res.status(201).json(newFeedback);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create feedback', error: error.message });
  }
};

// @desc    Get all feedbacks
// @route   GET /api/feedback
// @access  Admin (optional)
const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch feedbacks', error: error.message });
  }
};



module.exports = {
  createFeedback,
  getAllFeedbacks,
};
