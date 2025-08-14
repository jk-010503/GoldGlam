const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
    },
    review: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    karat: {
      type: String,
      required: true,
      trim: true,
    },
    gold_weight: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      enum: ['rings', 'earrings', 'bangles', 'necklace'], // Restrict allowed categories
    },
    imglink: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true } // Adds createdAt & updatedAt
);

module.exports = mongoose.model('Product', productSchema);
