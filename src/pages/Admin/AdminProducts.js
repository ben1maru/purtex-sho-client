import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts, deleteProduct } from '../../api/productApi';
import './AdminTables.css'; // Використовуємо ті ж стилі, що й для замовлень
const AdminProducts = () => {
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
        const res = await fetchProducts();
        // Нам потрібні тільки товари, а не фільтри
        setProducts(res.data.products || res.data); 
    } catch (error) {
        console.error("Failed to fetch products", error);
    } finally {
        setLoading(false);
    }
}, []);

useEffect(() => {
    loadProducts();
}, [loadProducts]);

const handleDelete = async (productId) => {
    // Запитуємо підтвердження перед видаленням
    if (window.confirm('Opravdu si přejete tento produkt smazat?')) {
        try {
            await deleteProduct(productId);
            // Після успішного видалення оновлюємо список товарів
            loadProducts(); 
        } catch (error) {
            console.error("Failed to delete product", error);
            alert('Chyba při mazání produktu.');
        }
    }
};

if (loading) return <p>Načítání produktů...</p>;

return (
    <div>
        <div className="admin-header">
            <h2>Správa produktů</h2>
            <Link to="/admin/products/new" className="add-new-btn">
                + Přidat nový produkt
            </Link>
        </div>
        <table className="admin-table">
            <thead>
                <tr>
                    <th>Název</th>
                    <th>Cena</th>
                    <th>Kód produktu</th>
                    <th>Akce</th>
                </tr>
            </thead>
            <tbody>
                {products.map(product => (
                    <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{parseFloat(product.price).toLocaleString()} Kč</td>
                        <td>{product.product_code}</td>
                        <td className="actions-cell">
                            <Link to={`/admin/products/edit/${product.id}`} className="edit-btn">Upravit</Link>
                            <button onClick={() => handleDelete(product.id)} className="delete-btn">Smazat</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
};
export default AdminProducts;