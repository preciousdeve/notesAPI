
const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            index: true, 
        },
        content: {
            type: String, 
            required: [true, 'Content is required'],
            index: true, 
        },
        category: {
            type: String, 
            default: 'General',
        },
        tags: {
            type: [String],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);
noteSchema.index({ title: 'text', content: 'text' });
const noteModel = mongoose.model('Note', noteSchema);

module.exports = noteModel;