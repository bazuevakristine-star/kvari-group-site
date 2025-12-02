(function () {
  const translations = {
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.materials": "Materials",
      "nav.tech": "Technology",
      "nav.gallery": "Gallery",
      "nav.contacts": "Contacts",

      "footer.tagline": "Bright, reliable facade solutions for modern buildings.",

      "index.hero.title": "Your right choice in facade solutions",
      "index.hero.text": "KVARI GROUP is a Georgian group of companies specializing in design, production and installation of modern ventilated facades.",
      "index.hero.btn": "View projects gallery",
      "index.hero.badge": "Since 2018",
      "index.hero.stat1.title": "55 000+ m²",
      "index.hero.stat1.text": "Of installed facades in Georgia",
      "index.hero.stat2.title": "All regions",
      "index.hero.stat2.text": "Projects in Tbilisi, Batumi, Kutaisi and resorts",
      "index.hero.stat3.title": "Full cycle",
      "index.hero.stat3.text": "From 3D design to installation",

      "index.group.title": "Group of companies",
      "index.group.text": "KVARI GROUP unites production, installation and distribution companies in one structure to provide a complete facade solution for investors, developers and contractors.",
      "index.group.card1.title": "KVARI LLC",
      "index.group.card1.text": "Metal constructions and facade metal products.",
      "index.group.card2.title": "Ventilated Facades LLC",
      "index.group.card2.text": "Facade installation and service of any complexity.",
      "index.group.card3.title": "Basic Constructions LLC",
      "index.group.card3.text": "Distribution of facade materials.",
      "index.group.card4.title": "Project logistics",
      "index.group.card4.text": "Organization of supply and delivery for facade projects.",

      "index.services.title": "What we do",
      "index.services.card1.title": "Metal facade constructions",
      "index.services.card1.text": "Design and production of metal subsystems for ventilated facades based on steel, galvanized and aluminium profiles.",
      "index.services.card2.title": "Alucobond & composite facades",
      "index.services.card2.text": "Engineering and installation of modern facades with aluminium composite panels, HPL and fibre cement.",
      "index.services.card3.title": "3D facade design",
      "index.services.card3.text": "3D visualization of the finished building so the client sees the future facade before installation.",
      "index.services.btn.services": "All services",
      "index.services.btn.materials": "Facade materials",

      "about.title": "About KVARI GROUP",
      "about.lead": "KVARI GROUP is a leader in facade installation and facade engineering in Georgia with completed projects in all key regions of the country.",
      "about.facts.title": "Facts about us",
      "about.facts.item1": "Operating on the market since 2018.",
      "about.facts.item2": "More than 55 000 m² of installed facades.",
      "about.facts.item3": "Projects in Tbilisi, Kutaisi, Batumi, Kobuleti and well-known resorts of Georgia.",
      "about.facts.item4": "Partnership with leading suppliers: Grossbond, Sibalux, Asash, PMS-Aluminyum.",
      "about.facts.item5": "Clients include Batumi Investment, Green Line Service, Beta Group, Zura Palace, Real Palace, Gumbati and others.",
      "about.approach.title": "Our approach",
      "about.approach.text1": "We focus on balanced, expressive facade solutions that highlight both the architecture and the surrounding environment.",
      "about.approach.text2": "Our team carefully selects materials and technologies to achieve long-term durability and a clean, modern appearance.",
      "about.adv.title": "Our advantages",
      "about.adv.card1.title": "Full-cycle production",
      "about.adv.card1.text": "From engineering and 3D design to production of metal constructions and installation on the site.",
      "about.adv.card2.title": "Professional service",
      "about.adv.card2.text": "We work with facilities of different size and complexity and provide technical support at every stage.",
      "about.adv.card3.title": "Stable partnership",
      "about.adv.card3.text": "We build long-term cooperation based on transparency, realistic deadlines and accurate planning.",

      "services.title": "Services & products",
      "services.lead": "KVARI GROUP offers a complete range of facade services from engineering to turnkey installation.",
      "services.card1.title": "Metal constructions for facades",
      "services.card1.text": "Design and fabrication of supporting metal frameworks, brackets and elements for ventilated facade systems.",
      "services.card2.title": "Alucobond & composite facades",
      "services.card2.text": "Production and installation of facades made of aluminium composite panels in different colours and textures.",
      "services.card3.title": "3D facade design",
      "services.card3.text": "Preparation of detailed 3D models to visualize the future building and approve the facade concept.",
      "services.card4.title": "Welding service",
      "services.card4.text": "Professional welding works for metal constructions, including on-site assembly.",
      "services.card5.title": "Facade installation",
      "services.card5.text": "Installation of ventilated facades of any complexity with quality control at every stage.",
      "services.card6.title": "Wholesale of facade materials",
      "services.card6.text": "Supply of composite panels, HPL, fibre cement and related facade components for partners and contractors.",

      "materials.title": "Facade materials",
      "materials.lead": "We work only with reliable facade materials from trusted manufacturers.",
      "materials.card1.title": "Aluminium composite panels",
      "materials.card1.text": "Lightweight and durable material, ideal for modern architectural solutions with a wide range of colours and textures.",
      "materials.card2.title": "HPL panels",
      "materials.card2.text": "High-pressure laminate panels resistant to moisture, UV and mechanical impact, suitable for intensive operation.",
      "materials.card3.title": "Fibre cement panels",
      "materials.card3.text": "Environmentally friendly facade panels combining strength and natural appearance, suitable for different climate zones.",

      "tech.title": "Facade technology",
      "tech.lead": "We use modern ventilated facade systems with different frame and insulation options.",
      "tech.subsystems.title": "Subsystem (frame) options",
      "tech.subsystems.item1": "Black steel square tubes.",
      "tech.subsystems.item2": "Galvanized profiles.",
      "tech.subsystems.item3": "Aluminium profiles.",
      "tech.subsystems.item4": "Stainless steel profiles.",
      "tech.insulation.title": "Insulation & waterproofing",
      "tech.insulation.item1": "Mineral wool.",
      "tech.insulation.item2": "Foam plastic boards.",
      "tech.insulation.item3": "Protective waterproof membranes.",
      "tech.alucobond.title": "Types of Alucobond installation",
      "tech.alucobond.item1": "Cassette system with overlap.",
      "tech.alucobond.item2": "1+1 cassette system.",
      "tech.alucobond.item3": "Joint using H-profile connectors.",
      "tech.alucobond.text": "Depending on the design requirements and building location we select the most efficient technical solution for each object.",

      "gallery.title": "Project gallery",
      "gallery.lead": "Replace the images in the /images folder with your own project photos – use the same file names to update the gallery.",
      "gallery.note": "To add more photos, simply upload new image files to the images folder and copy any of the figure blocks above with the new file name.",

      "contacts.title": "Contacts",
      "contacts.lead": "Get in touch with KVARI GROUP offices in Georgia.",
      "contacts.main.title": "Main contact",
      "contacts.main.name.label": "Name:",
      "contacts.main.name.value": "Tamaz Mophinadze",
      "contacts.main.fb.label": "Facebook:",
      "contacts.main.fb.value": "Alucobond-ალუკაბონდი",
      "contacts.batumi.title": "Batumi office",
      "contacts.batumi.addr": "Batumi, Fridona Halvashi str., b. 10B, office 24",
      "contacts.tbilisi.title": "Tbilisi office",
      "contacts.tbilisi.addr": "Tbilisi, Agladze str., b. 15, office 11",
      "contacts.note": "This website intentionally does not contain a contact form. Please use the phone number or email above to reach us."
    },

    ru: {
      "nav.home": "Главная",
      "nav.about": "О компании",
      "nav.services": "Услуги",
      "nav.materials": "Материалы",
      "nav.tech": "Технологии",
      "nav.gallery": "Галерея",
      "nav.contacts": "Контакты",

      "footer.tagline": "Яркие и надёжные фасадные решения для современных зданий.",

      "index.hero.title": "Ваш правильный выбор фасадных решений",
      "index.hero.text": "KVARI GROUP — грузинская группа компаний, специализирующаяся на проектировании, производстве и монтаже современных вентилируемых фасадов.",
      "index.hero.btn": "Перейти в галерею проектов",
      "index.hero.badge": "С 2018 года",
      "index.hero.stat1.title": "55 000+ м²",
      "index.hero.stat1.text": "Смонтированных фасадов по всей Грузии",
      "index.hero.stat2.title": "Все регионы",
      "index.hero.stat2.text": "Объекты в Тбилиси, Батуми, Кутаиси и курортах",
      "index.hero.stat3.title": "Полный цикл",
      "index.hero.stat3.text": "От 3D‑проекта до монтажа",

      "index.group.title": "Группа компаний",
      "index.group.text": "KVARI GROUP объединяет производство, монтаж и дистрибуцию фасадных материалов в единой структуре и предлагает комплексное решение для инвесторов, застройщиков и подрядчиков.",
      "index.group.card1.title": "KVARI LLC",
      "index.group.card1.text": "Металлоконструкции и фасадные металлические изделия.",
      "index.group.card2.title": "Ventilated Facades LLC",
      "index.group.card2.text": "Монтаж и сервис фасадов любой сложности.",
      "index.group.card3.title": "Basic Constructions LLC",
      "index.group.card3.text": "Дистрибуция фасадных материалов.",
      "index.group.card4.title": "Проектная логистика",
      "index.group.card4.text": "Организация поставок и доставки для фасадных проектов.",

      "index.services.title": "Чем мы занимаемся",
      "index.services.card1.title": "Фасадные металлоконструкции",
      "index.services.card1.text": "Проектирование и изготовление подсистем для вентилируемых фасадов на основе стальных, оцинкованных и алюминиевых профилей.",
      "index.services.card2.title": "Фасады из композита и Alucobond",
      "index.services.card2.text": "Инженерия и монтаж современных фасадов из алюминиевых композитных панелей, HPL и фиброцемента.",
      "index.services.card3.title": "3D‑дизайн фасада",
      "index.services.card3.text": "3D‑визуализация готового здания, чтобы заказчик заранее увидел будущий фасад.",
      "index.services.btn.services": "Все услуги",
      "index.services.btn.materials": "Фасадные материалы",

      "about.title": "О компании KVARI GROUP",
      "about.lead": "KVARI GROUP — лидер по монтажу и инженерии фасадов в Грузии, реализовавший проекты во всех ключевых регионах страны.",
      "about.facts.title": "Факты о нас",
      "about.facts.item1": "Работаем на рынке с 2018 года.",
      "about.facts.item2": "Более 55 000 м² смонтированных фасадов.",
      "about.facts.item3": "Объекты в Тбилиси, Кутаиси, Батуми, Кобулети и известных курортах Грузии.",
      "about.facts.item4": "Партнёрство с ведущими поставщиками: Grossbond, Sibalux, Asash, PMS‑Aluminyum.",
      "about.facts.item5": "Среди клиентов: Batumi Investment, Green Line Service, Beta Group, Zura Palace, Real Palace, Gumbati и другие.",
      "about.approach.title": "Наш подход",
      "about.approach.text1": "Мы делаем акцент на сбалансированных и выразительных фасадных решениях, подчеркивающих архитектуру здания и окружение.",
      "about.approach.text2": "Команда тщательно подбирает материалы и технологии, чтобы обеспечить долговечность и современный внешний вид.",
      "about.adv.title": "Наши преимущества",
      "about.adv.card1.title": "Полный производственный цикл",
      "about.adv.card1.text": "От инженерии и 3D‑проекта до изготовления металлоконструкций и монтажа на объекте.",
      "about.adv.card2.title": "Профессиональный сервис",
      "about.adv.card2.text": "Работаем с объектами разного масштаба и сложности, сопровождая клиента на всех этапах.",
      "about.adv.card3.title": "Надёжное партнёрство",
      "about.adv.card3.text": "Строим долгосрочные отношения на основе прозрачности, реальных сроков и точного планирования.",

      "services.title": "Услуги и продукция",
      "services.lead": "KVARI GROUP предлагает полный комплекс фасадных услуг — от проектирования до сдачи объекта «под ключ».",
      "services.card1.title": "Металлоконструкции для фасадов",
      "services.card1.text": "Проектирование и изготовление несущих рам, кронштейнов и элементов подсистемы для вентилируемых фасадов.",
      "services.card2.title": "Фасады из Alucobond и композита",
      "services.card2.text": "Производство и монтаж фасадов из алюминиевых композитных панелей разных цветов и фактур.",
      "services.card3.title": "3D‑проектирование фасадов",
      "services.card3.text": "Подготовка детализированных 3D‑моделей для согласования концепции фасада.",
      "services.card4.title": "Сварочные работы",
      "services.card4.text": "Профессиональные сварочные работы по металлоконструкциям, включая сборку на площадке.",
      "services.card5.title": "Монтаж фасадов",
      "services.card5.text": "Монтаж вентилируемых фасадов любой сложности с контролем качества на каждом этапе.",
      "services.card6.title": "Оптовые поставки материалов",
      "services.card6.text": "Поставка композита, HPL, фиброцемента и комплектующих для партнёров и подрядчиков.",

      "materials.title": "Фасадные материалы",
      "materials.lead": "Мы работаем только с проверенными фасадными материалами от надёжных производителей.",
      "materials.card1.title": "Алюминиевые композитные панели",
      "materials.card1.text": "Лёгкий и прочный материал, идеально подходящий для современных архитектурных решений, с широким выбором цветов и фактур.",
      "materials.card2.title": "HPL‑панели",
      "materials.card2.text": "Панели высокого давления, устойчивые к влаге, ультрафиолету и механическим воздействиям — подходят для интенсивной эксплуатации.",
      "materials.card3.title": "Фиброцементные панели",
      "materials.card3.text": "Экологичные фасадные панели, сочетающие прочность и естественный внешний вид, пригодные для разных климатических зон.",

      "tech.title": "Фасадные технологии",
      "tech.lead": "Мы используем современные вентилируемые фасадные системы с различными вариантами подсистем и утепления.",
      "tech.subsystems.title": "Варианты подсистемы (каркаса)",
      "tech.subsystems.item1": "Профили из чёрного металла (квадратные трубы).",
      "tech.subsystems.item2": "Оцинкованные профили.",
      "tech.subsystems.item3": "Алюминиевые профили.",
      "tech.subsystems.item4": "Профили из нержавеющей стали.",
      "tech.insulation.title": "Утепление и гидроизоляция",
      "tech.insulation.item1": "Минеральная вата.",
      "tech.insulation.item2": "Пенополистирольные плиты.",
      "tech.insulation.item3": "Защитные влагозащитные мембраны.",
      "tech.alucobond.title": "Схемы монтажа Alucobond",
      "tech.alucobond.item1": "Кассетная система с нахлёстом.",
      "tech.alucobond.item2": "Кассетная система 1+1.",
      "tech.alucobond.item3": "Стыковка при помощи Н‑профиля.",
      "tech.alucobond.text": "В зависимости от архитектурных требований и расположения здания мы подбираем оптимальное техническое решение для каждого объекта.",

      "gallery.title": "Галерея проектов",
      "gallery.lead": "Замените изображения в папке /images на фотографии ваших объектов — с теми же именами файлов, чтобы обновить галерею.",
      "gallery.note": "Чтобы добавить больше фото, загрузите новые файлы в папку images и скопируйте любой блок figure выше, указав новое имя файла.",

      "contacts.title": "Контакты",
      "contacts.lead": "Свяжитесь с офисами KVARI GROUP в Грузии.",
      "contacts.main.title": "Основной контакт",
      "contacts.main.name.label": "Имя:",
      "contacts.main.name.value": "Тамаз Мофинадзе",
      "contacts.main.fb.label": "Facebook:",
      "contacts.main.fb.value": "Alucobond-ალუკაბონდი",
      "contacts.batumi.title": "Офис в Батуми",
      "contacts.batumi.addr": "Батуми, ул. Фридона Халваши, д. 10Б, офис 24",
      "contacts.tbilisi.title": "Офис в Тбилиси",
      "contacts.tbilisi.addr": "Тбилиси, ул. Агладзе, д. 15, офис 11",
      "contacts.note": "На сайте намеренно нет формы обратной связи. Пожалуйста, используйте телефон или e‑mail, указанные выше."
    }
  };

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
    try {
      localStorage.setItem("kvari_lang", lang);
    } catch (e) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    let current = "en";
    try {
      const stored = localStorage.getItem("kvari_lang");
      if (stored && translations[stored]) current = stored;
    } catch (e) {}
    applyLanguage(current);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const lang = btn.getAttribute("data-lang");
        applyLanguage(lang);
      });
    });
  });
})();
