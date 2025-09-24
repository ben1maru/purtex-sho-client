import React, { useState, useEffect, useCallback } from 'react';
import ProductCard from '../../components/ProductCard/ProductCard';
import ProductFilter from '../../components/ProductFilter/ProductFilter';
import { fetchProducts } from '../../api/productApi';
import { FaFilter } from 'react-icons/fa';
import './ProductsPage.css';

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [filterOptions, setFilterOptions] = useState({ sizes: [], covers: [] });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const [sortOption, setSortOption] = useState('default');
    const [filters, setFilters] = useState({
        price: 0,
        covers: [],
        sizes: [],
    });
    const [maxPrice, setMaxPrice] = useState(0);

    // Новий стан для видимості мобільних фільтрів
    const [mobileFiltersVisible, setMobileFiltersVisible] = useState(false);

    const loadProducts = useCallback(async (currentFilters) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetchProducts(currentFilters);
            const { products: fetchedProducts, filters: apiFilters } = response.data;

            sortProducts(fetchedProducts, sortOption);
            
            if (filterOptions.sizes.length === 0) {
                setFilterOptions(apiFilters);
                if (fetchedProducts.length > 0) {
                    const maxProductPrice = Math.ceil(Math.max(...fetchedProducts.map(p => parseFloat(p.price))));
                    setMaxPrice(maxProductPrice);
                    setFilters(prev => ({ ...prev, price: maxProductPrice }));
                }
            }
        } catch (err) {
            setError('Nepodařilo se načíst produkty. Zkuste to prosím později.');
        } finally {
            setIsLoading(false);
        }
    }, [sortOption, filterOptions.sizes.length]);

    const sortProducts = (productsToSort, option) => {
        let sorted = [...productsToSort];
        switch (option) {
            case 'price-asc':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                sorted.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }
        setProducts(sorted);
    };

    useEffect(() => {
        if (maxPrice > 0) {
            loadProducts(filters);
        }
    }, [filters, loadProducts, maxPrice]);
    
    useEffect(() => {
        sortProducts(products, sortOption);
    }, [sortOption]);

    useEffect(() => {
        loadProducts({});
    }, []);

    const handleFilterChange = (filterName, value) => {
        setFilters(prevFilters => ({ ...prevFilters, [filterName]: value }));
    };
    
    if (isLoading && products.length === 0) {
        return <div className="products-page-container"><p className="status-message">Načítání produktů...</p></div>;
    }

    if (error) {
        return <div className="products-page-container"><p className="status-message error">{error}</p></div>;
    }
    
    return (
        <div className="products-page-container">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-title">Naše matrace</h1>
                    <p className="page-subtitle">Vyberte si ideální matraci pro váš zdravý a pohodlný spánek.</p>
                </div>
                
                <div className="products-page-layout">
                    <div className={`filters-wrapper ${mobileFiltersVisible ? 'visible' : ''}`}>
                        <ProductFilter 
                            filters={filters} 
                            onFilterChange={handleFilterChange}
                            maxPrice={maxPrice}
                            options={filterOptions}
                        />
                    </div>
                    
                    <div className="products-grid-container">
                        <button 
                            className="mobile-filter-toggle" 
                            onClick={() => setMobileFiltersVisible(!mobileFiltersVisible)}
                        >
                            <FaFilter />
                            {mobileFiltersVisible ? 'Skrýt filtry' : 'Zobrazit filtry'}
                        </button>

                        <div className="sort-bar">
                            <label htmlFor="sort">Řadit podle:</label>
                            <select id="sort" value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                                <option value="default">Výchozí</option>
                                <option value="price-asc">Ceny (od nejlevnější)</option>
                                <option value="price-desc">Ceny (od nejdražší)</option>
                                <option value="name-asc">Názvu (A-Z)</option>
                            </select>
                        </div>

                        {isLoading && products.length > 0 ? <p className="status-message">Filtrování...</p> : 
                            products.length > 0 ? (
                                <div className="products-grid">
                                    {products.map(product => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <p className="no-products-message">Podle zadaných filtrů nebyly nalezeny žádné produkty.</p>
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;