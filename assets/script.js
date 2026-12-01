const I18N = {
  uk: {
    nav_home: "Головна",
    nav_about: "Про нас",
    nav_services: "Меню",
    nav_gallery: "Галерея",
    nav_contacts: "Контакти",
    hero_title: "Кафе Amazing у Полонному",
    hero_subtitle: "Простір для відпочинку за чашкою кави та напоїв. Працюємо щодня з 09:00 до 22:00.",
    hero_cta: "Переглянути меню",
    feat_1_title: "Графік роботи",
    feat_1_desc: "Щодня з 09:00 до 22:00, без вихідних.",
    feat_2_title: "Оцінка",
    feat_2_desc: "Рейтинг 4.6 на основі 44 відгуків на Google Maps.",
    footer_address: "вулиця Лесі Українки, 113, Полонне",
    about_heading: "Про заклад",
    about_text_1: "Кафе Amazing пропонує відвідувачам час для відпочинку та приємного проведення часу за чашкою кави чи улюбленими напоями.",
    about_text_2: "Заклад має високий рейтинг 4.6 на основі відгуків на Google Maps та користується популярністю серед мешканців і гостей міста.",
    services_heading: "Меню та напої",
    services_intro: "Асортимент включає класичні кавові напої, чай та інші позиції для відпочинку.",
    menu_item_1: "Кавові напої (еспресо, американо, капучино, лате)",
    menu_item_2: "Чай та гарячі напої",
    menu_item_3: "Охолоджуючі напої",
    gallery_heading: "Фотогалерея",
    contacts_heading: "Контакти",
    addr_label: "Адреса:",
    hours_label: "Графік роботи:",
    hours_val: "Щодня з 09:00 до 22:00",
    map_link: "Відкрити на Google Maps"
  },
  ru: {
    nav_home: "Главная",
    nav_about: "О нас",
    nav_services: "Меню",
    nav_gallery: "Галерея",
    nav_contacts: "Контакты",
    hero_title: "Кафе Amazing в Полонном",
    hero_subtitle: "Пространство для отдыха за чашкой кофе и напитков. Работаем ежедневно с 09:00 до 22:00.",
    hero_cta: "Посмотреть меню",
    feat_1_title: "График работы",
    feat_1_desc: "Ежедневно с 09:00 до 22:00, без выходных.",
    feat_2_title: "Оценка",
    feat_2_desc: "Рейтинг 4.6 на основе 44 отзывов на Google Maps.",
    footer_address: "улица Леси Украинки, 113, Полонное",
    about_heading: "О заведении",
    about_text_1: "Кафе Amazing предлагает посетителям время для отдыха и приятного времяпрепровождения за чашкой кофе или любимыми напитками.",
    about_text_2: "Заведение имеет высокий рейтинг 4.6 на основе отзывов на Google Maps и пользуется популярностью среди жителей и гостей города.",
    services_heading: "Меню и напитки",
    services_intro: "Ассортимент включает классические кофейные напитки, чай и другие позиции для отдыха.",
    menu_item_1: "Кофейные напитки (эспрессо, американо, капучино, латте)",
    menu_item_2: "Чай и горячие напитки",
    menu_item_3: "Охлаждающие напитки",
    gallery_heading: "Фотогалерея",
    contacts_heading: "Контакты",
    addr_label: "Адрес:",
    hours_label: "График работы:",
    hours_val: "Ежедневно с 09:00 до 22:00",
    map_link: "Открыть на Google Maps"
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Menu",
    nav_gallery: "Gallery",
    nav_contacts: "Contacts",
    hero_title: "Amazing Coffee Shop in Polonne",
    hero_subtitle: "A space to relax over a cup of coffee and drinks. Open daily from 09:00 to 22:00.",
    hero_cta: "View Menu",
    feat_1_title: "Opening Hours",
    feat_1_desc: "Daily from 09:00 to 22:00, no days off.",
    feat_2_title: "Rating",
    feat_2_desc: "Rated 4.6 based on 44 reviews on Google Maps.",
    footer_address: "113 Lesi Ukrainky Street, Polonne",
    about_heading: "About the Venue",
    about_text_1: "Amazing offers visitors a place to relax and enjoy their time over a cup of coffee or favorite drinks.",
    about_text_2: "The venue has a high rating of 4.6 based on Google Maps reviews and is popular among locals and guests.",
    services_heading: "Menu & Drinks",
    services_intro: "The assortment includes classic coffee drinks, tea, and other items for your visit.",
    menu_item_1: "Coffee drinks (espresso, americano, cappuccino, latte)",
    menu_item_2: "Tea and hot beverages",
    menu_item_3: "Refreshing drinks",
    gallery_heading: "Photo Gallery",
    contacts_heading: "Contacts",
    addr_label: "Address:",
    hours_label: "Opening Hours:",
    hours_val: "Daily from 09:00 to 22:00",
    map_link: "Open on Google Maps"
  }
};

function setLang(lang) {
  if (!I18N[lang]) return;
  localStorage.setItem('site_lang', lang);
  document.documentElement.setAttribute('lang', lang);
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('site_lang') || 'uk';
  setLang(savedLang);

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => {
      setLang(btn.getAttribute('data-lang'));
    });
  });
});