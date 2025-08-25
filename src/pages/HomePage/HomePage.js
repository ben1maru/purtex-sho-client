import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
// Оновлюємо набір іконок
import { FaTag, FaShippingFast, FaHome, FaHeadset, FaAward } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import './HomePage.css';

// Прямі посилання на зображення з сайту purtex.cz
const heroBgUrl = 'https://cdn2.purtex.cz/themes/purtex/assets/img/o-spolecnosti-purtex.jpg';
const mattressSectionUrl = 'https://cdn2.purtex.cz/58775-home_default/adriana-viscofoam-dcy.jpg';

// Конфігурація для анімацій
const fadeInFromBottom = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" },
    viewport: { once: true },
};

const HomePage = () => {

    const categories = [
        {
            title: 'Matrace',
            description: 'Kvalitní spánek začíná s našimi matracemi! Objednejte si vysoce komfortní matrace pro maximální podporu spánku.',
            imageUrl: 'https://cdn2.purtex.cz/themes/purtex/assets/img/matrace.png', // Виправив .pngg на .png
            link: '/products'
        },
        {
            title: 'Čalouněné postele',
            description: 'Naše matrace vám poskytne maximální pohodlí na jedné z našich čalouněných postelí. Přineste do vašeho domova pohodlí a eleganci!',
            imageUrl: 'https://cdn2.purtex.cz/themes/purtex/assets/img/calounene-postele.png',
            link: '/products/beds'
        },
        {
            title: 'Rošty',
            description: 'Matrace usazená na kvalitním roštu zajistí vašemu tělu během spánku ještě lepší oporu a tím i pohodlí.',
            imageUrl: 'https://cdn2.purtex.cz/themes/purtex/assets/img/rosty.png',
            link: '/products/slats'
        },
        {
            title: 'Akce a novinky',
            description: 'Podívejte se na novinky a akce na matrace, postele, rošty i ostatní produkty z naší nabídky!',
            imageUrl: 'https://cdn2.purtex.cz/themes/purtex/assets/img/novinky.png',
            link: '/sales'
        },
        {
            title: 'Postele a komody',
            description: 'Pro příznivce dřevěného nábytku nabízíme kvalitní komody a postele z masivu. Vybavte svou ložnici funkčním a stylovým nábytkem!',
            imageUrl: 'https://cdn2.purtex.cz/themes/purtex/assets/img/postele.png',
            link: '/products/furniture'
        },
        {
            title: 'Doplňky',
            description: 'Uvelebte se na své nové matraci se speciálně tvarovaným polštářem, či se zachumlejte do komfortní přikrývky.',
            imageUrl: 'https://cdn2.purtex.cz/themes/purtex/assets/img/doplnky.png',
            link: '/products/accessories'
        }
    ];

    const benefits = [
        {
            icon: <FaTag />,
            title: 'Kvalita za nejlepší ceny',
            description: 'Český a slovenský výrobce, německé a belgické certifikované materiály.'
        },
        {
            icon: <FaShippingFast />,
            title: 'Doprava zdarma nad 2000 Kč',
            description: 'U nás máte dopravu zdarma na všechny objednávky nad 2000 Kč.'
        },
        {
            icon: <FaHome />,
            title: 'Vyzkoušení a osobní odběr',
            description: 'Všechny matrace si můžete vyzkoušet po domluvě s našimi prodejnami.'
        },
        {
            icon: <FaHeadset />,
            title: 'Zákaznický servis',
            description: 'Nevíte si rady? Napište nám a my vám rádi zodpovíme všechny vaše dotazy.'
        },
        {
            icon: <FaAward />,
            title: 'Záruka až 5 let',
            description: 'Záruční doba je až 5 let. U nás se nemusíte bát, že se něco pokazí.'
        }
    ];


    return (
        <div className="home-page">
            {/* --- Секція 1: Герой (Hero) --- */}
            <section className="hero-section" style={{ backgroundImage: `url(${heroBgUrl})` }}>
                <div className="hero-overlay"></div>
                <motion.div 
                    className="hero-content container"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                >
                    <h1>Kvalitní spánek začíná u nás</h1>
                    <p>Český výrobce matrací, postelí a roštů s tradicí od roku 1995.</p>
                    <Link to="/products" className="cta-button">
                        Prohlédnout matrace
                    </Link>
                </motion.div>
            </section>

            {/* --- Секція 2: ОНОВЛЕНІ Переваги --- */}
            <section className="new-benefits-section">
                <div className="container">
                    <div className="new-benefits-grid">
                        {benefits.map((benefit, index) => (
                             <motion.div 
                                key={index} 
                                className="new-benefit-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                             >
                                <div className="new-benefit-icon">{benefit.icon}</div>
                                <div className="new-benefit-content">
                                    <h3>{benefit.title}</h3>
                                    <p>{benefit.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- Секція 3: Категорії товарів --- */}
            <section className="categories-section">
                <div className="container">
                    <motion.h2 {...fadeInFromBottom} className="section-title">
                        Matrace, rošty a postele od Purtexu
                    </motion.h2>
                    <div className="categories-grid">
                        {categories.map((category, index) => (
                            <motion.div
                                key={category.title}
                                initial="initial"
                                whileInView="whileInView"
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                variants={{
                                    initial: { opacity: 0, y: 30 },
                                    whileInView: { opacity: 1, y: 0 }
                                }}
                            >
                                <Link to={category.link} className="category-card">
                                    <div className="category-card-arrow">
                                        <FiArrowUpRight />
                                    </div>
                                    <div className="category-card-image">
                                        <img src={category.imageUrl} alt={category.title} />
                                    </div>
                                    <div className="category-card-content">
                                        <h3>{category.title}</h3>
                                        <p>{category.description}</p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- Секція 4: Інтерактивна секція матеріалів --- */}
            <section className="materials-section">
                <div className="materials-container container">
                    <div className="materials-sticky-visual">
                        <motion.h2 {...fadeInFromBottom}>Technologie pro váš komfort</motion.h2>
                        <motion.img 
                            src={mattressSectionUrl} 
                            alt="Průřez matrací" 
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                        />
                    </div>
                    <div className="materials-text-content">
                        <div className="material-item">
                            <h3>Paměťová pěna</h3>
                            <p>Reaguje na teplo a tlak, dokonale se přizpůsobí křivkám vašeho těla a poskytuje výjimečné pohodlí a podporu.</p>
                        </div>
                        <div className="material-item">
                            <h3>Studená (HR) pěna</h3>
                            <p>Vyniká vysokou elasticitou, tvarovou stálostí a prodyšností, což zajišťuje optimální odvod vlhkosti a dlouhou životnost.</p>
                        </div>
                        <div className="material-item">
                            <h3>Přírodní latex</h3>
                            <p>Hypoalergenní a antibakteriální materiál, který je pružný a prodyšný. Ideální volba pro alergiky a zdravý spánek.</p>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* --- Секція 5: Заклик до дії (CTA) --- */}
            <section className="final-cta-section container">
                 <motion.div {...fadeInFromBottom}>
                    <h2>Nevíte si rady s výběrem?</h2>
                    <p>Prozkoumejte naši kompletní nabídku a najděte si matraci snů.</p>
                    <Link to="/products" className="cta-button">
                        Zobrazit všechny produkty
                    </Link>
                 </motion.div>
            </section>
        </div>
    );
};

export default HomePage;