const translations = {
    fr: {
        nav_about: "À Propos",
        nav_expertise: "Expertise",
        nav_services: "Services",
        nav_contact: "Contact",
        hero_title_1: "Façonner l'Avenir",
        hero_title_2: "Avec l'Innovation",
        hero_subtitle: "Nous propulsons votre entreprise vers de nouveaux sommets grâce à notre expertise en Intelligence Artificielle et Transformation Digitale.",
        hero_btn: "Découvrir nos services",
        expertise_prefix: "Notre",
        expertise_title: "Expertise",
        exp_1: "Intelligence Artificielle",
        exp_2: "Solutions IA",
        exp_3: "Ingénierie Logicielle",
        exp_4: "Transformation Cloud",
        exp_5: "Données & Architecture",
        exp_6: "Transformation Digitale de l'Assurance",
        services_prefix: "Nos",
        services_title: "Services",
        srv_1: "Le développement et l'édition de logiciels",
        srv_2: "L'intégration de solutions informatiques (ERP, Business Intelligence, Data, etc.)",
        srv_3: "Le conseil et l'accompagnement en systèmes d'information",
        srv_4: "L'accompagnement à la transformation digitale des entreprises, dans le secteur public et privé",
        srv_5: "Les services digitaux (développement web et mobile, automatisation, data, etc.)",
        srv_6: "La formation dans les domaines informatiques.",
        contact_prefix: "Contactez",
        contact_title: "Nous",
        contact_name: "Nom complet",
        contact_email: "Adresse Email",
        contact_message: "Votre Message",
        contact_submit: "Envoyer le message",
        footer_desc: "Nous propulsons votre entreprise vers de nouveaux sommets grâce à l'Intelligence Artificielle et la Transformation Digitale.",
        footer_links_title: "Liens Rapides",
        footer_contact_title: "Coordonnées",
        footer_location: "Zone Univ N, Tevragh Zeina, Nouakchott, Mauritanie",
        footer_rights: "Tous droits réservés."
    },
    en: {
        nav_about: "About",
        nav_expertise: "Expertise",
        nav_services: "Services",
        nav_contact: "Contact",
        hero_title_1: "Shaping the Future",
        hero_title_2: "With Innovation",
        hero_subtitle: "We propel your business to new heights with our expertise in Artificial Intelligence and Digital Transformation.",
        hero_btn: "Discover our services",
        expertise_prefix: "Our",
        expertise_title: "Expertise",
        exp_1: "Artificial Intelligence",
        exp_2: "AI Solutions",
        exp_3: "Software Engineering",
        exp_4: "Cloud Transformation",
        exp_5: "Data & Architecture",
        exp_6: "Insurance Digital Transformation",
        services_prefix: "Our",
        services_title: "Services",
        srv_1: "Software development and publishing",
        srv_2: "Integration of IT solutions (ERP, Business Intelligence, Data, etc.)",
        srv_3: "Consulting and support in information systems",
        srv_4: "Support for digital transformation of companies, in public and private sectors",
        srv_5: "Digital services (web and mobile development, automation, data, etc.)",
        srv_6: "Training in IT fields.",
        contact_prefix: "Contact",
        contact_title: "Us",
        contact_name: "Full Name",
        contact_email: "Email Address",
        contact_message: "Your Message",
        contact_submit: "Send Message",
        footer_desc: "We propel your business to new heights with Artificial Intelligence and Digital Transformation.",
        footer_links_title: "Quick Links",
        footer_contact_title: "Contact Info",
        footer_location: "Zone Univ N, Tevragh Zeina, Nouakchott, Mauritania",
        footer_rights: "All rights reserved."
    },
    ar: {
        nav_about: "معلومات عنا",
        nav_expertise: "خبرتنا",
        nav_services: "خدماتنا",
        nav_contact: "اتصل بنا",
        hero_title_1: "تشكيل المستقبل",
        hero_title_2: "بالابتكار",
        hero_subtitle: "نحن ندفع أعمالك إلى آفاق جديدة بفضل خبرتنا في الذكاء الاصطناعي والتحول الرقمي.",
        hero_btn: "اكتشف خدماتنا",
        expertise_prefix: "خبرتنا",
        expertise_title: "",
        exp_1: "الذكاء الاصطناعي",
        exp_2: "حلول الذكاء الاصطناعي",
        exp_3: "هندسة البرمجيات",
        exp_4: "التحول السحابي",
        exp_5: "البيانات والبنية التحتية",
        exp_6: "التحول الرقمي للتأمين",
        services_prefix: "خدماتنا",
        services_title: "",
        srv_1: "تطوير وإصدار البرمجيات",
        srv_2: "دمج الحلول المعلوماتية (تخطيط موارد المؤسسات، ذكاء الأعمال، البيانات، إلخ)",
        srv_3: "الاستشارة والمواكبة في نظم المعلومات",
        srv_4: "مواكبة التحول الرقمي للشركات في القطاعين العام والخاص",
        srv_5: "الخدمات الرقمية (تطوير الويب والموبايل، الأتمتة، البيانات، إلخ)",
        srv_6: "التكوين في المجالات المعلوماتية.",
        contact_prefix: "اتصل",
        contact_title: "بنا",
        contact_name: "الاسم الكامل",
        contact_email: "البريد الإلكتروني",
        contact_message: "رسالتك",
        contact_submit: "إرسال الرسالة",
        footer_desc: "نحن ندفع أعمالك إلى آفاق جديدة بفضل الذكاء الاصطناعي والتحول الرقمي.",
        footer_links_title: "روابط سريعة",
        footer_contact_title: "معلومات الاتصال",
        footer_location: "المنطقة الجامعية N، تفرغ زينة، نواكشوط، موريتانيا",
        footer_rights: "جميع الحقوق محفوظة."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const langBtns = document.querySelectorAll('.lang-btn');
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');

    // Add scroll animation to cards
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        observer.observe(card);
    });

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const lang = btn.getAttribute('data-lang');
            
            // Set direction
            document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
            document.documentElement.lang = lang;

            // Translate elements
            elementsToTranslate.forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[lang][key] !== undefined) {
                    el.textContent = translations[lang][key];
                }
            });

            // Re-apply gradient to specific texts that lost it during translation
            document.querySelector('[data-i18n="hero_title_1"]').classList.add('gradient-text');
            document.querySelector('[data-i18n="expertise_prefix"]').classList.add('gradient-text');
            document.querySelector('[data-i18n="services_prefix"]').classList.add('gradient-text');
            document.querySelector('[data-i18n="contact_prefix"]').classList.add('gradient-text');
        });
    });
});
