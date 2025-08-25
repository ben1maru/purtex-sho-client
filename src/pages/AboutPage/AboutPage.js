import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaUsers, FaHeart } from 'react-icons/fa';
import './AboutPage.css';

const aboutImageUrl = 'https://cdn2.purtex.cz/themes/purtex/assets/img/o-spolecnosti-purtex.jpg';

const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: 'easeOut' },
    viewport: { once: true },
};

const AboutPage = () => {
    return (
        <div className="about-page-container">
            <div className="about-hero" style={{ backgroundImage: `url(${aboutImageUrl})` }}>
                <div className="about-hero-overlay">
                    <motion.h1 initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
                        Příběh české kvality od roku 1995
                    </motion.h1>
                </div>
            </div>

            <div className="container content-section">
                <motion.div {...fadeIn}>
                    <h2>Naše historie a mise</h2>
                    <p>
                        Společnost Purtex s.r.o. byla založena v roce 1995 a od samého začátku se specializujeme na výrobu matrací, postelí a lamelových roštů. Naší misí je přinášet do českých domácností zdravý a kvalitní spánek. Všechny naše produkty vyrábíme v České republice s důrazem na precizní zpracování a použití certifikovaných, zdravotně nezávadných materiálů.
                    </p>
                </motion.div>

                <motion.div className="values-section" {...fadeIn}>
                    <h2>Naše hodnoty</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <FaAward className="value-icon" />
                            <h3>Tradice a kvalita</h3>
                            <p>Stavíme na více než 25 letech zkušeností a poctivé české výrobě.</p>
                        </div>
                        <div className="value-card">
                            <FaUsers className="value-icon" />
                            <h3>Zákaznický přístup</h3>
                            <p>Každý zákazník je pro nás partner. Nabízíme odborné poradenství a výrobu na míru.</p>
                        </div>
                        <div className="value-card">
                            <FaHeart className="value-icon" />
                            <h3>Zdraví a komfort</h3>
                            <p>Naše matrace jsou navrženy pro maximální pohodlí a podporu zdravého spánku.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AboutPage;