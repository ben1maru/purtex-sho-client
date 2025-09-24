import React from 'react';
import './ProductFilter.css';

const ProductFilter = ({ filters, onFilterChange, maxPrice, options }) => {
    
    // Функція тепер працює з 'option.name', а не просто з 'value'
    const handleCheckboxChange = (filterName, value) => {
        const currentValues = [...filters[filterName]];
        if (currentValues.includes(value)) {
            onFilterChange(filterName, currentValues.filter(item => item !== value));
        } else {
            onFilterChange(filterName, [...currentValues, value]);
        }
    };

    return (
        <aside className="filters-sidebar">
            <h4>Filtrovat produkty</h4>

            <div className="filter-group">
                <h5>Cena do: <span>{filters.price.toLocaleString()} Kč</span></h5>
                <input 
                    type="range" 
                    min="0" 
                    max={maxPrice}
                    step="100"
                    value={filters.price}
                    onChange={(e) => onFilterChange('price', parseInt(e.target.value))}
                    className="price-slider"
                    disabled={maxPrice === 0}
                />
            </div>

            {/* --- Блок Покриттів --- */}
            {options.covers && options.covers.length > 0 && (
                <div className="filter-group">
                    <h5>Potah</h5>
                    <div className="filter-options-list">
                        {/* Тепер ми ітеруємо масив об'єктів */}
                        {options.covers.map(option => (
                            <div key={option.id} className="checkbox-item">
                                <input 
                                    type="checkbox" 
                                    id={`cover-${option.id}`} 
                                    value={option.name} // value - це ім'я
                                    // Перевіряємо, чи є ім'я опції в масиві вибраних
                                    checked={filters.covers.includes(option.name)}
                                    onChange={() => handleCheckboxChange('covers', option.name)}
                                />
                                <label htmlFor={`cover-${option.id}`}>{option.name}</label>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* --- Блок Розмірів --- */}
            {options.sizes && options.sizes.length > 0 && (
                <div className="filter-group">
                    <h5>Rozměr</h5>
                    <div className="filter-options-list">
                        {options.sizes.map(option => (
                            <div key={option.id} className="checkbox-item">
                                <input 
                                    type="checkbox" 
                                    id={`size-${option.id}`} 
                                    value={option.name}
                                    checked={filters.sizes.includes(option.name)}
                                    onChange={() => handleCheckboxChange('sizes', option.name)}
                                />
                                <label htmlFor={`size-${option.id}`}>{option.name}</label>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </aside>
    );
};

export default ProductFilter;