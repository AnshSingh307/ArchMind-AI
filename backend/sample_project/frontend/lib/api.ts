import axios from 'axios';
export async function getProducts() { const response = await axios.get('/api/products'); return response.data; }
