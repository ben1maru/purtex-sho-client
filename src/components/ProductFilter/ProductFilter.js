import React from 'react';
import './ProductFilter.css';

const materialOptions = ['Paměťová pěna', 'HR pěna', 'PUR pěna', 'Latex'];
const hardnessOptions = ['Měkká', 'Střední', 'Tvrdá'];

const ProductFilter = ({ filters, onFilterChange, maxPrice }) => {
    
    const handleCheckboxChange = (filterName, value) => {
        // Створюємо копію масиву фільтрів
        const currentValues = [...filters[filterName]];
        // Якщо значення вже є, видаляємо його. Якщо немає - додаємо.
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
                <h5>Cena do: <span>{filters.price} Kč</span></h5>
                <input 
                    type="range" 
                    min="3000" 
                    max={maxPrice}
                    step="100"
                    value={filters.price}
                    onChange={(e) => onFilterChange('price', parseInt(e.target.value))}
                    className="price-slider"
                />
            </div>

            <div className="filter-group">
                <h5>Materiál</h5>
                {materialOptions.map(option => (
                    <div key={option} className="checkbox-item">
                        <input 
                            type="checkbox" 
                            id={option} 
                            value={option}
                            checked={filters.materials.includes(option)}
                            onChange={() => handleCheckboxChange('materials', option)}
                        />
                        <label htmlFor={option}>{option}</label>
                    </div>
                ))}
            </div>

            <div className="filter-group">
                <h5>Tuhost</h5>
                {hardnessOptions.map(option => (
                    <div key={option} className="checkbox-item">
                        <input 
                            type="checkbox" 
                            id={option} 
                            value={option}
                            checked={filters.hardness.includes(option)}
                            onChange={() => handleCheckboxChange('hardness', option)}
                        />
                        <label htmlFor={option}>{option}</label>
                    </div>
                ))}
            </div>
        </aside>
    );
};

export default ProductFilter;