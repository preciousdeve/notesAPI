const noteModel = require('../models/Note');

// Create a note
const createNote = async (req, res) => {
  try {
    const note = await noteModel.create(req.body);
    res.status(201).json({ success: true, data: note });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get all notes
const getNotes = async (req, res) => {
  try {
    const { page = 1, limit = 10, sort = '-createdAt', search, category } = req.query;
    const query = {};
    if (search) {
      query.$text = { $search: search };
    }
    if (category) {
      query.category = category;
    }
    const notes = await noteModel.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await noteModel.countDocuments(query);
    res.status(200).json({ success: true, count: notes.length, total, data: notes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single note
const getNote = async (req, res) => {
  try {
    const note = await noteModel.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }
    res.status(200).json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update note
const updateNote = async (req, res) => {
  try {
    const note = await noteModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }
    res.status(200).json({ success: true, data: note });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete note
const deleteNote = async (req, res) => {
  try {
    const note = await noteModel.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }
    res.status(200).json({ success: true, message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
module.exports = { getNotes, getNote, updateNote, createNote, deleteNote };