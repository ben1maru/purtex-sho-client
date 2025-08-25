import React, { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard/ProductCard';
import ProductFilter from '../../components/ProductFilter/ProductFilter';
// 1. ІМПОРТУЄМО ДАНІ ІЗ ЗОВНІШНЬОГО ФАЙЛУ
import { mockProducts } from '../../data/products';
import './ProductsPage.css';

// 2. СТАРИЙ МАСИВ ЗВІДСИ ВИДАЛЕНО

// Динамічно знаходимо максимальну ціну для слайдера
const maxPrice = Math.max(...mockProducts.map(p => p.price));

const ProductsPage = () => {
    // Стан для відфільтрованих товарів, які ми будемо показувати
    const [filteredProducts, setFilteredProducts] = useState(mockProducts);
    
    // Стан для опцій сортування
    const [sortOption, setSortOption] = useState('default');
    
    // Стан для всіх фільтрів в одному об'єкті
    const [filters, setFilters] = useState({
        price: maxPrice,
        materials: [],
        hardness: [],
    });

    // Функція для оновлення стану фільтрів
    const handleFilterChange = (filterName, value) => {
        setFilters(prevFilters => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };

    // useEffect спрацьовує кожного разу, коли змінюються фільтри або опція сортування
    useEffect(() => {
        let tempProducts = [...mockProducts];

        // 1. Фільтрація
        tempProducts = tempProducts.filter(product => product.price <= filters.price);

        if (filters.materials.length > 0) {
            tempProducts = tempProducts.filter(product => filters.materials.includes(product.material));
        }

        if (filters.hardness.length > 0) {
            tempProducts = tempProducts.filter(product => filters.hardness.includes(product.hardness));
        }

        // 2. Сортування
        switch (sortOption) {
            case 'price-asc':
                tempProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                tempProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                tempProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }

        setFilteredProducts(tempProducts);
    }, [filters, sortOption]);

    return (
        // Головний контейнер сторінки для відступу від хедера
        <div className="products-page-container">
            {/* Внутрішній .container для центрування контенту */}
            <div className="container">
                <div className="page-header">
                    <h1 className="page-title">Naše matrace</h1>
                    <p className="page-subtitle">Vyberte si ideální matraci pro váš zdravý a pohodlný spánek.</p>
                </div>
                
                <div className="products-page-layout">
                    <ProductFilter 
                        filters={filters} 
                        onFilterChange={handleFilterChange}
                        maxPrice={maxPrice}
                    />
                    
                    <div className="products-grid-container">
                        <div className="sort-bar">
                            <label htmlFor="sort">Řadit podle:</label>
                            <select id="sort" value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                                <option value="default">Výchozí</option>
                                <option value="price-asc">Ceny (od nejlevnější)</option>
                                <option value="price-desc">Ceny (od nejdražší)</option>
                                <option value="name-asc">Názvu (A-Z)</option>
                            </select>
                        </div>

                        {filteredProducts.length > 0 ? (
                            <div className="products-grid">
                                {filteredProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <p className="no-products-message">Podle zadaných filtrů nebyly nalezeny žádné produkty.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;