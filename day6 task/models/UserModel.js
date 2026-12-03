
const mongoose = require('mongoose');

// Create User Schema
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    age: {
        type: Number,
        required: true
    },

    role: {
        type: String,
        required: true,
        default: 'user',
        enum: ['user', 'admin']
    }

});

// Create User Model
const User = mongoose.model('User', userSchema);

// Export User Model
module.exports = User;
