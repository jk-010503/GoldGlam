
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/goldglam';

const productSchema = new mongoose.Schema({
  id: Number, title: String, review: Number, karat: String, gold_weight: String, category: String, imglink: String, price: Number
});
const Product = mongoose.model('Product', productSchema);

async function run(){
  await mongoose.connect(MONGO_URI);
  const jsonPath = path.join(__dirname, '../client/src/assets/products.json');
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  await Product.deleteMany({});
  await Product.insertMany(data);
  console.log(`Seeded ${data.length} products.`);
  await mongoose.disconnect();
}
run().catch(e=>{ console.error(e); process.exit(1); });
