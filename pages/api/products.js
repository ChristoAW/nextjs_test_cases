import fs from 'fs/promises';
import path from 'path';

export default async function handler(req, res) {
  try {
    const filePath = path.join(process.cwd(), 'data', 'products.json');
    
    const jsonData = await fs.readFile(filePath, 'utf-8');
    
    const products = JSON.parse(jsonData);
    
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Gagal memuat data produk', error: error.message });
  }
}