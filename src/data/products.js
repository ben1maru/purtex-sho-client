// src/data/products.js
export const mockProducts = [
    { 
        id: 1, 
        name: 'Matrace Royal ANTYDEKUBIT', 
        subtitle: 'Oboustranná sendvičová matrace se 7zónovou profilací',
        price: 6599, 
        code: '200082943',
        deliveryTime: 'Dodání 10 - 12 pracovních dnů',
        images: [
            'https://cdn3.purtex.cz/58961-large_default/matrace-lucy-hybrid-20-hard.jpg'
],
        tag: 'Akce', 
        material: 'Paměťová pěna', 
        hardness: 'Střední', 
        description: 'Luxusní matrace s antidekubitním prořezem, ideální pro zmírnění tlaku a maximální regeneraci těla během spánku. Výška matrace je 24 cm.',
        options: {
            covers: ['Snow 100g', 'Aloe Vera', 'Bamboo'],
            sizes: ['200x90x18cm', '200x80x18cm', '195x85x18cm']
        }
    },
    { 
        id: 2, 
        name: 'Matrace PREMIUM ORTHOPEDIC', 
        subtitle: 'Vysoce kvalitní ortopedická matrace pro zdravý spánek',
        price: 8999, 
        code: '200082944',
        deliveryTime: 'Skladem, dodání 2 - 3 dny',
        images: [
            'https://cdn2.purtex.cz/58968-home_default/matrace-plus-hard-2024.jpg'
        ],
        tag: 'Novinka', 
        material: 'HR pěna', 
        hardness: 'Tvrdá', 
        description: 'Ortopedická matrace navržená pro dokonalou oporu páteře. Kombinace studené pěny a speciálních zón zajišťuje komfort a dlouhou životnost. Výška matrace je 28 cm.',
        options: {
            covers: ['Snow 100g', 'Tencel'],
            sizes: ['200x90x28cm', '200x140x28cm', '200x180x28cm']
        }
    },
    { 
        id: 3, 
        name: 'Matrace Adela 20', 
        subtitle: 'Kvalitní matrace za skvělou cenu',
        price: 4790, 
        code: '200082945',
        deliveryTime: 'Dodání 5 - 7 pracovních dnů',
        images: [
            'https://cdn2.purtex.cz/58776-home_default/matrace-zone-aloe-vera.jpg'
        ],
        tag: null, 
        material: 'PUR pěna', 
        hardness: 'Střední', 
        description: 'Oblíbená matrace s optimálním poměrem ceny a kvality. Jádro z kvalitní PUR pěny poskytuje spolehlivou oporu. Výška matrace je 20 cm.',
        options: {
            covers: ['Standard', 'Aloe Vera'],
            sizes: ['200x90x20cm', '200x80x20cm']
        }
    },
    // Додай сюди інші товари за аналогією
];

// Виносимо imageUrl з першого зображення для сумісності з карткою товару
mockProducts.forEach(p => {
    if (p.images && p.images.length > 0) {
        p.imageUrl = p.images[0];
    }
});