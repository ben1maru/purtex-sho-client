import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { createProduct, fetchProductById, updateProduct, fetchProductOptions } from '../../api/productApi';
import './ProductForm.css';

const ProductForm = () => {
    const [product, setProduct] = useState({
        name: '', subtitle: '', price: '', product_code: '', delivery_time: '', tag: '', description_html: '',
    });
    const [images, setImages] = useState(['']);
    const [allSizes, setAllSizes] = useState([]);
    const [allCovers, setAllCovers] = useState([]);
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedCovers, setSelectedCovers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = Boolean(id);

    useEffect(() => {
        const loadFormData = async () => {
            setLoading(true);
            try {
                // Крок 1: Завжди завантажуємо всі можливі опції
                const optionsRes = await fetchProductOptions();
                const availableSizes = optionsRes.data.sizes.map(s => ({ value: s.id, label: s.name }));
                const availableCovers = optionsRes.data.covers.map(c => ({ value: c.id, label: c.name }));
                setAllSizes(availableSizes);
                setAllCovers(availableCovers);

                // Крок 2: Якщо це режим редагування, завантажуємо дані товару
                if (isEditing) {
                    const productRes = await fetchProductById(id);
                    const productData = productRes.data;

                    if (productData) {
                        // Заповнюємо поля форми
                        setProduct({
                            name: productData.name || '',
                            subtitle: productData.subtitle || '',
                            price: productData.price || '',
                            product_code: productData.product_code || '',
                            delivery_time: productData.delivery_time || '',
                            tag: productData.tag || '',
                            description_html: productData.description_html || ''
                        });
                        setImages(productData.images && productData.images.length > 0 ? productData.images : ['']);
                        
                        // --- НОВА ЛОГІКА ЗІСТАВЛЕННЯ ПО ІМЕНІ ---
                        // productData.sizes - це масив рядків ["name1", "name2"]
                        // availableSizes - це масив об'єктів [{value, label}, {value, label}]
                        if (Array.isArray(productData.sizes) && Array.isArray(availableSizes)) {
                            const sizesToSelect = availableSizes.filter(option => 
                                productData.sizes.includes(option.label)
                            );
                            setSelectedSizes(sizesToSelect);
                        }

                        if (Array.isArray(productData.covers) && Array.isArray(availableCovers)) {
                            const coversToSelect = availableCovers.filter(option =>
                                productData.covers.includes(option.label)
                            );
                            setSelectedCovers(coversToSelect);
                        }
                    }
                }
            } catch (error) {
                console.error("Failed to load form data:", error);
            } finally {
                setLoading(false);
            }
        };

        loadFormData();
    }, [id, isEditing]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (index, value) => {
        const newImages = [...images];
        newImages[index] = value;
        setImages(newImages);
    };

    const addImageField = () => setImages([...images, '']);
    const removeImageField = (index) => setImages(images.filter((_, i) => i !== index));

    const handleCheckboxChange = (currentSelection, setSelection, option) => {
        const isSelected = currentSelection.some(item => item.value === option.value);
        if (isSelected) {
            setSelection(currentSelection.filter(item => item.value !== option.value));
        } else {
            setSelection([...currentSelection, option]);
        }
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        const dataToSubmit = {
            ...product,
            price: parseFloat(product.price),
            images: images.filter(img => img && img.trim() !== ''),
            sizes: selectedSizes.map(s => s.value),
            covers: selectedCovers.map(c => c.value),
        };

        try {
            if (isEditing) {
                await updateProduct(id, dataToSubmit);
            } else {
                await createProduct(dataToSubmit);
            }
            navigate('/admin/products');
        } catch (error) {
            console.error("Failed to save product", error);
            alert("Chyba při ukládání produktu!");
        }
    };

    if (loading) {
        return <p style={{ textAlign: 'center', padding: '50px' }}>Načítání formuláře...</p>;
    }

    return (
        <div className="product-form-container">
            <form onSubmit={handleSubmit} className="product-form">
                <h2>{isEditing ? 'Upravit produkt' : 'Vytvořit nový produkt'}</h2>

                <div className="form-group">
                    <label>Název produktu</label>
                    <input name="name" value={product.name} onChange={handleInputChange} required />
                </div>
                
                <div className="form-group">
                    <label>Podtitul</label>
                    <input name="subtitle" value={product.subtitle} onChange={handleInputChange} />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Cena (Kč)</label>
                        <input type="number" step="0.01" name="price" value={product.price} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                        <label>Kód produktu</label>
                        <input name="product_code" value={product.product_code} onChange={handleInputChange} />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Dodací lhůta</label>
                        <input name="delivery_time" value={product.delivery_time} onChange={handleInputChange} />
                    </div>
                    <div className="form-group">
                        <label>Štítek (např. Akce, Novinka)</label>
                        <input name="tag" value={product.tag} onChange={handleInputChange} />
                    </div>
                </div>
                
                <div className="form-group">
                    <label>Popis</label>
                    <CKEditor
                        editor={ClassicEditor}
                        data={product.description_html}
                        onChange={(event, editor) => {
                            setProduct(prev => ({ ...prev, description_html: editor.getData() }));
                        }}
                    />
                </div>

                <div className="form-group">
                    <label>Obrázky (URL)</label>
                    {images.map((img, index) => (
                        <div key={index} className="image-input-row">
                            <input value={img} onChange={(e) => handleImageChange(index, e.target.value)} placeholder="https://..." />
                            {images.length > 1 && <button type="button" className="remove-image-btn" onClick={() => removeImageField(index)}>×</button>}
                        </div>
                    ))}
                    <button type="button" className="add-image-btn" onClick={addImageField}>Přidat další obrázek</button>
                </div>
                
                <div className="form-row">
                    <div className="form-group">
                        <label>Dostupné rozměry</label>
                        <div className="checkbox-group">
                            {allSizes.map(sizeOption => (
                                <div key={sizeOption.value} className="checkbox-item-admin">
                                    <input 
                                        type="checkbox" 
                                        id={`size-${sizeOption.value}`}
                                        value={sizeOption.value}
                                        checked={selectedSizes.some(s => s.value === sizeOption.value)}
                                        onChange={() => handleCheckboxChange(selectedSizes, setSelectedSizes, sizeOption)}
                                    />
                                    <label htmlFor={`size-${sizeOption.value}`}>{sizeOption.label}</label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Dostupné potahy</label>
                        <div className="checkbox-group">
                            {allCovers.map(coverOption => (
                                <div key={coverOption.value} className="checkbox-item-admin">
                                    <input 
                                        type="checkbox" 
                                        id={`cover-${coverOption.value}`}
                                        value={coverOption.value}
                                        checked={selectedCovers.some(c => c.value === coverOption.value)}
                                        onChange={() => handleCheckboxChange(selectedCovers, setSelectedCovers, coverOption)}
                                    />
                                    <label htmlFor={`cover-${coverOption.value}`}>{coverOption.label}</label>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <button type="submit" className="save-btn" disabled={loading}>Uložit produkt</button>
            </form>
        </div>
    );
};

export default ProductForm;