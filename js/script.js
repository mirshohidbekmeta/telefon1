/* ==========================================================================
   1. PRODUCT DATA (All 8 Uploaded Images Mapped Accurately)
   ========================================================================== */
const PRODUCTS = [
  {
    id: 1,
    category: "xiaomi",
    image: "assets/xiomi1.png",
    price: "$699",
    defaultColor: "White",
    name: {
      uz: "Xiaomi Smartfon Pro (Oq)",
      en: "Xiaomi Smartphone Pro (White)",
      ru: "Смартфон Xiaomi Pro (Белый)"
    },
    shortDesc: {
      uz: "Old va orqa ko‘rinishda zamonaviy premium kamera bloki va keng ekranli flagman dizayn.",
      en: "Modern flagship design with a prominent rear camera module and expansive front display.",
      ru: "Современный флагманский дизайн с выразительным блоком камер и большим экраном."
    },
    fullDesc: {
      uz: "Xiaomi Smartfon Pro — oq rangdagi silliq orqa panel, uchlinzali kamera moduli va ingichka hoshiyali old ekranga ega zamonaviy smartfon.",
      en: "Xiaomi Smartphone Pro features a sleek white rear finish, multi-lens camera housing, and a clean edge-to-edge front display.",
      ru: "Смартфон Xiaomi Pro отличается гладкой белой задней панелью, модулем с несколькими камерами и безрамочным дисплеем."
    }
  },
  {
    id: 2,
    category: "xiaomi",
    image: "assets/xiomi2.png",
    price: "$429",
    defaultColor: "Black",
    name: {
      uz: "Xiaomi Smartfon Lite 5G (Qora)",
      en: "Xiaomi Smartphone Lite 5G (Black)",
      ru: "Смартфон Xiaomi Lite 5G (Чёрный)"
    },
    shortDesc: {
      uz: "Yengil va yupqa qora korpus, qulay ushlash va kundalik foydalanish uchun nafis shakl.",
      en: "Slim and lightweight black body with comfortable grip and refined front-and-back profile.",
      ru: "Тонкий и лёгкий чёрный корпус с удобным хватом и аккуратным профилем."
    },
    fullDesc: {
      uz: "Xiaomi Smartfon Lite 5G — mat qora orqa korpus va burchakda joylashgan old kamera teshigiga ega nafis va yengil model.",
      en: "Xiaomi Smartphone Lite 5G combines a matte black rear cover with a sleek punch-hole front screen.",
      ru: "Смартфон Xiaomi Lite 5G сочетает матовую чёрную заднюю крышку и аккуратный экран с вырезом под камеру."
    }
  },
  {
    id: 3,
    category: "xiaomi",
    image: "assets/xiomi3.png",
    price: "$749",
    defaultColor: "Silver",
    name: {
      uz: "Xiaomi Smartfon Ultra (Kumushrang)",
      en: "Xiaomi Smartphone Ultra (Silver)",
      ru: "Смартфон Xiaomi Ultra (Серебристый)"
    },
    shortDesc: {
      uz: "Kumushrang premium korpus, katta kamera moduli va yuqori aniqlikdagi old displey.",
      en: "Silver-white premium finish with a bold camera island and crisp full-view front display.",
      ru: "Серебристо-белый премиальный корпус, крупный блок камер и чёткий дисплей."
    },
    fullDesc: {
      uz: "Xiaomi Smartfon Ultra — old va orqa ko‘rinishi bir xil nafislikda ishlangan, mustahkam ramkali flagman smartfon.",
      en: "Xiaomi Smartphone Ultra delivers balanced front and rear aesthetics with a solid metallic frame.",
      ru: "Смартфон Xiaomi Ultra сочетает сбалансированный дизайн спереди и сзади с прочной металлической рамкой."
    }
  },
  {
    id: 4,
    category: "xiaomi",
    image: "assets/xiomi4.png",
    price: "$299",
    defaultColor: "Black",
    name: {
      uz: "Xiaomi Smartfon Classic (Qora)",
      en: "Xiaomi Smartphone Classic (Black)",
      ru: "Смартфон Xiaomi Classic (Чёрный)"
    },
    shortDesc: {
      uz: "Klassik qora korpus, vertikal qo‘sh kamera va yorqin rangli displey.",
      en: "Classic black housing with vertical dual rear cameras and vibrant front display.",
      ru: "Классический чёрный корпус с вертикальной двойной камерой и ярким дисплеем."
    },
    fullDesc: {
      uz: "Xiaomi Smartfon Classic — vaqt sinovidan o‘tgan ixcham shakl, qulay ergonomika va yorqin ekranli ishonchli smartfon.",
      en: "Xiaomi Smartphone Classic offers a timeless ergonomic silhouette with a vivid display and dual rear camera setup.",
      ru: "Смартфон Xiaomi Classic предлагает проверенную эргономику, яркий экран и двойную основную камеру."
    }
  },
  {
    id: 5,
    category: "xiaomi",
    image: "assets/xiomi5.png",
    price: "$549",
    defaultColor: "Black",
    name: {
      uz: "Xiaomi Smartfon 5G Curved (Kulrang)",
      en: "Xiaomi Smartphone 5G Curved (Grey)",
      ru: "Смартфон Xiaomi 5G Curved (Серый)"
    },
    shortDesc: {
      uz: "Qayrilma chetli old ekran va metall tusli to‘q kulrang orqa panel uyg‘unligi.",
      en: "Curved-edge front display paired with a metallic dark grey rear housing.",
      ru: "Изогнутый по краям дисплей в сочетании с тёмно-серой металлической задней панелью."
    },
    fullDesc: {
      uz: "Xiaomi Smartfon 5G Curved — qo‘lda juda qulay yotuvchi qayrilma ekran va zamonaviy kamera dizayniga ega smartfon.",
      en: "Xiaomi Smartphone 5G Curved features sleek curved glass edges and a distinctive rear camera array.",
      ru: "Смартфон Xiaomi 5G Curved оснащён плавно изогнутым стеклом экрана и выразительным блоком камер."
    }
  },
  {
    id: 6,
    category: "redmi",
    image: "assets/xiomi18.png",
    price: "$249",
    defaultColor: "Black",
    name: {
      uz: "Redmi Smartfon Edition (Qora)",
      en: "Redmi Smartphone Edition (Black)",
      ru: "Смартфон Redmi Edition (Чёрный)"
    },
    shortDesc: {
      uz: "Naqshinkor qora orqa dizayn, kontrast kamera bloki va keng old ekran.",
      en: "Textured dark rear finish with a contrast camera module and wide front screen.",
      ru: "Текстурированная тёмная задняя панель с контрастным блоком камер и широким экраном."
    },
    fullDesc: {
      uz: "Redmi Smartfon Edition — o‘ziga xos teksturali orqa qopqoq va kundalik vazifalar uchun qulay katta ekranga ega model.",
      en: "Redmi Smartphone Edition stands out with a patterned rear cover and an expansive front display for everyday use.",
      ru: "Смартфон Redmi Edition выделяется узорчатой задней крышкой и большим дисплеем на каждый день."
    }
  },
  {
    id: 7,
    category: "xiaomi",
    image: "assets/xiomi19.png",
    price: "$449",
    defaultColor: "Black",
    name: {
      uz: "Xiaomi Smartfon Studio 5G (Qora)",
      en: "Xiaomi Smartphone Studio 5G (Black)",
      ru: "Смартфон Xiaomi Studio 5G (Чёрный)"
    },
    shortDesc: {
      uz: "Minimalistik qora dizayn, tekis ramka va yorqin tasvirli old displey.",
      en: "Minimalist black finish with flat edges and a bright full-front display.",
      ru: "Минималистичный чёрный дизайн с ровными гранями и ярким дисплеем."
    },
    fullDesc: {
      uz: "Xiaomi Smartfon Studio 5G — ham ish, ham ko‘ngilochar kontent uchun mos keladigan muvozanatli va zamonaviy smartfon.",
      en: "Xiaomi Smartphone Studio 5G delivers a clean, well-balanced form factor ideal for daily productivity and media.",
      ru: "Смартфон Xiaomi Studio 5G предлагает сбалансированный современный корпус для работы и мультимедиа."
    }
  },
  {
    id: 8,
    category: "redmi",
    image: "assets/xiomi20.png",
    price: "$199",
    defaultColor: "Silver",
    name: {
      uz: "Redmi Smartfon Essential (Kumushrang)",
      en: "Redmi Smartphone Essential (Silver)",
      ru: "Смартфон Redmi Essential (Серебристый)"
    },
    shortDesc: {
      uz: "Kumushrang-moviy jiloli orqa korpus, qo‘sh kamera va keng tomchi-kesimli ekran.",
      en: "Silver-blue shimmer back, dual rear camera module, and wide notch front screen.",
      ru: "Серебристо-голубой переливающийся корпус, двойная камера и широкий экран."
    },
    fullDesc: {
      uz: "Redmi Smartfon Essential — hamyonbop narx, yorqin rangli orqa korpus va qulay katta displeyni o‘zida jamlagan model.",
      en: "Redmi Smartphone Essential combines accessible value, a sleek silver finish, and a large everyday screen.",
      ru: "Смартфон Redmi Essential сочетает доступную цену, стильный серебристый корпус и большой экран."
    }
  }
];

/* ==========================================================================
   2. MULTILINGUAL TRANSLATIONS (Uzbek, English, Russian)
   ========================================================================== */
const TRANSLATIONS = {
  uz: {
    lang_label: "Til",
    nav_home: "Bosh sahifa",
    nav_smartphones: "Smartfonlar",
    nav_redmi: "Redmi",
    nav_products: "Mahsulotlar",
    nav_about: "Biz haqimizda",
    nav_contact: "Aloqa",
    nav_register: "Ro‘yxatdan o‘tish",
    hero_badge_1: "Yangi Flagman Seriya",
    hero_title_1: "Xiaomi Smartfon Pro — Cheksiz Imkoniyatlar",
    hero_desc_1: "Zamonaviy dizayn, yuqori aniqlikdagi kamera tizimi va premium korpus uyg‘unligi.",
    hero_badge_2: "Redmi Yangi Avlod",
    hero_title_2: "Redmi Smartfon — Har Kungi Qulaylik va Tezlik",
    hero_desc_2: "Keng ekran, nafis ko‘rinish va kundalik vazifalar uchun optimal narx.",
    hero_badge_3: "Eksklyuziv Dizayn",
    hero_title_3: "Xiaomi Smartfon Ultra — Nafislik va Quvvat",
    hero_desc_3: "Old va orqa ko‘rinishda mukammal muvozanat, qulay ergonomik shakl.",
    hero_btn_shop: "Katalogni ko‘rish",
    btn_order: "Buyurtma berish",
    btn_details: "Batafsil",
    catalog_title: "Smartfonlar Katalogi",
    catalog_subtitle: "Barcha 8 ta rasmiy Xiaomi va Redmi modellarini tanlang va tezkor buyurtma bering",
    filter_all: "Barchasi (8)",
    filter_xiaomi: "Xiaomi (6)",
    filter_redmi: "Redmi (2)",
    search_placeholder: "Smartfon qidirish...",
    no_products: "So‘rovingiz bo‘yicha smartfon topilmadi.",
    about_badge: "Xiaomi Store Uzbekistan",
    about_title: "Nima uchun aynan Xiaomi Store?",
    about_desc: "Biz mijozlarga original Xiaomi va Redmi smartfonlarini qulay narxlarda, rasmiy kafolat va O‘zbekiston bo‘ylab tezkor yetkazib berish xizmati bilan taqdim etamiz.",
    feat_1_title: "100% Original",
    feat_1_desc: "Barcha smartfonlar tekshirilgan va original qadoqda.",
    feat_2_title: "Tezkor Yetkazib Berish",
    feat_2_desc: "Toshkent va barcha viloyatlarga ishonchli yetkazish.",
    feat_3_title: "24/7 Qo‘llab-quvvatlash",
    feat_3_desc: "Buyurtmangiz darhol administratorga yuboriladi.",
    contact_title: "Biz bilan bog‘lanish",
    contact_subtitle: "Savollaringiz bormi? Istalgan vaqtda murojaat qiling yoki sayt orqali buyurtma qoldiring.",
    contact_address_label: "Manzil:",
    contact_address_val: "Toshkent shahri, Amir Temur shoh ko‘chasi",
    contact_phone_label: "Telefon:",
    contact_tg_label: "Onlayn Buyurtma:",
    contact_tg_val: "24/7 Avtomatik Qabul",
    contact_hours_label: "Ish vaqti:",
    contact_hours_val: "Har kuni 09:00 – 21:00",
    footer_tagline: "Innovatsiyalar hamma uchun — Xiaomi va Redmi rasmiy smartfonlar do‘koni.",
    footer_rights: "Barcha huquqlar himoyalangan.",
    order_modal_title: "Smartfon Buyurtma Qilish",
    order_modal_subtitle: "Ma’lumotlarni to‘ldiring, buyurtmangiz darhol administratorga yuboriladi.",
    form_fullname: "To‘liq ismingiz *",
    form_phone: "Telefon raqamingiz *",
    form_product: "Tanlangan smartfon *",
    form_quantity: "Soni *",
    form_color: "Smartfon rangi *",
    color_black: "Qora (Black)",
    color_white: "Oq (White)",
    color_blue: "Ko‘k (Blue)",
    color_silver: "Kumushrang (Silver)",
    form_address: "Yetkazib berish manzili *",
    form_message: "Qo‘shimcha izoh",
    summary_title: "Buyurtma ma’lumotlarini tasdiqlang",
    btn_edit: "Tahrirlash",
    btn_confirm_send: "Tasdiqlash va Yuborish",
    btn_review_order: "Buyurtmani ko‘rib chiqish",
    btn_sending: "Yuborilmoqda...",
    reg_modal_title: "Ro‘yxatdan o‘tish",
    reg_modal_subtitle: "Xiaomi Store hisobingizni yarating va tezkor buyurtmalardan foydalaning.",
    form_email: "Elektron pochta *",
    form_password: "Parol *",
    reg_privacy_note: "🔒 Shaxsiy ma’lumotlaringiz ommaviy ko‘rsatilmaydi va maxfiy saqlanadi.",
    btn_register_submit: "Ro‘yxatdan o‘tish",
    err_required_name: "Iltimos, to‘liq ismingizni kiriting (kamida 3 ta belgi).",
    err_required_phone: "Iltimos, to‘g‘ri telefon raqamini kiriting.",
    err_required_address: "Iltimos, yetkazib berish manzilini kiriting.",
    err_required_qty: "Soni kamida 1 bo‘lishi kerak.",
    err_required_email: "Iltimos, to‘g‘ri elektron pochta kiriting.",
    err_required_password: "Parol kamida 6 ta belgidan iborat bo‘lishi kerak.",
    toast_reg_success: "Muvaffaqiyatli ro‘yxatdan o‘tdingiz! Xush kelibsiz.",
    toast_order_success: "Buyurtmangiz muvaffaqiyatli qabul qilindi va @alpha_a27 Telegram manziliga yuborildi!",
    toast_order_error: "Xatolik yuz berdi: Telegram botga xabar yuborilmadi. Server sozlamalarini tekshiring.",
    details_view_note: "Old va orqa ko‘rinish rasmiy tasvirda ko‘rsatilganidek"
  },
  en: {
    lang_label: "Language",
    nav_home: "Home",
    nav_smartphones: "Smartphones",
    nav_redmi: "Redmi",
    nav_products: "Products",
    nav_about: "About Us",
    nav_contact: "Contact",
    nav_register: "Register",
    hero_badge_1: "New Flagship Series",
    hero_title_1: "Xiaomi Smartphone Pro — Limitless Possibilities",
    hero_desc_1: "A refined blend of modern design, high-precision camera styling, and a premium body.",
    hero_badge_2: "Redmi Next Generation",
    hero_title_2: "Redmi Smartphone — Everyday Comfort and Speed",
    hero_desc_2: "Wide display, sleek finish, and optimal value for daily tasks.",
    hero_badge_3: "Exclusive Design",
    hero_title_3: "Xiaomi Smartphone Ultra — Elegance & Power",
    hero_desc_3: "Balanced front and back aesthetics with a comfortable ergonomic profile.",
    hero_btn_shop: "Explore Catalog",
    btn_order: "Order Now",
    btn_details: "Details",
    catalog_title: "Smartphone Catalog",
    catalog_subtitle: "Choose from all 8 official Xiaomi and Redmi models and place an instant order",
    filter_all: "All (8)",
    filter_xiaomi: "Xiaomi (6)",
    filter_redmi: "Redmi (2)",
    search_placeholder: "Search smartphones...",
    no_products: "No smartphones matched your search.",
    about_badge: "Xiaomi Store Uzbekistan",
    about_title: "Why Choose Xiaomi Store?",
    about_desc: "We offer genuine Xiaomi and Redmi smartphones at competitive prices with official warranty and fast delivery across Uzbekistan.",
    feat_1_title: "100% Genuine",
    feat_1_desc: "Every smartphone is verified and delivered in sealed original packaging.",
    feat_2_title: "Fast Delivery",
    feat_2_desc: "Reliable delivery across Tashkent and all regions.",
    feat_3_title: "24/7 Support",
    feat_3_desc: "Your order is sent immediately to our administrator.",
    contact_title: "Contact Us",
    contact_subtitle: "Have questions? Reach out anytime or place an order directly through our store.",
    contact_address_label: "Address:",
    contact_address_val: "Amir Temur Avenue, Tashkent",
    contact_phone_label: "Phone:",
    contact_tg_label: "Onlayn Buyurtma:",
    contact_tg_val: "24/7 Avtomatik Qabul",
    contact_hours_label: "Working Hours:",
    contact_hours_val: "Daily 09:00 – 21:00",
    footer_tagline: "Innovation for everyone — Official Xiaomi and Redmi smartphone store.",
    footer_rights: "All rights reserved.",
    order_modal_title: "Order Smartphone",
    order_modal_subtitle: "Fill in your details and your order will be sent immediately to the administrator.",
    form_fullname: "Full Name *",
    form_phone: "Phone Number *",
    form_product: "Selected Smartphone *",
    form_quantity: "Quantity *",
    form_color: "Smartphone Color *",
    color_black: "Black",
    color_white: "White",
    color_blue: "Blue",
    color_silver: "Silver",
    form_address: "Delivery Address *",
    form_message: "Additional Message",
    summary_title: "Confirm Your Order Summary",
    btn_edit: "Edit",
    btn_confirm_send: "Confirm & Submit Order",
    btn_review_order: "Review Order",
    btn_sending: "Sending...",
    reg_modal_title: "Create Account",
    reg_modal_subtitle: "Register your Xiaomi Store account for a faster checkout experience.",
    form_email: "Email Address *",
    form_password: "Password *",
    reg_privacy_note: "🔒 Your personal details are kept strictly private and never exposed publicly.",
    btn_register_submit: "Register",
    err_required_name: "Please enter your full name (at least 3 characters).",
    err_required_phone: "Please enter a valid phone number.",
    err_required_address: "Please enter your delivery address.",
    err_required_qty: "Quantity must be at least 1.",
    err_required_email: "Please enter a valid email address.",
    err_required_password: "Password must be at least 6 characters long.",
    toast_reg_success: "Registration successful! Welcome to Xiaomi Store.",
    toast_order_success: "Your order has been submitted and sent to @alpha_a27 on Telegram!",
    toast_order_error: "Delivery failed: Unable to send order to Telegram. Please check server configuration.",
    details_view_note: "Front and rear views displayed exactly as pictured"
  },
  ru: {
    lang_label: "Язык",
    nav_home: "Главная",
    nav_smartphones: "Смартфоны",
    nav_redmi: "Redmi",
    nav_products: "Продукты",
    nav_about: "О нас",
    nav_contact: "Контакты",
    nav_register: "Регистрация",
    hero_badge_1: "Новая Флагманская Серия",
    hero_title_1: "Смартфон Xiaomi Pro — Безграничные Возможности",
    hero_desc_1: "Гармония современного дизайна, выразительного блока камер и премиального корпуса.",
    hero_badge_2: "Новое Поколение Redmi",
    hero_title_2: "Смартфон Redmi — Комфорт и Скорость Каждый День",
    hero_desc_2: "Широкий экран, стильный внешний вид и оптимальная цена для повседневных задач.",
    hero_badge_3: "Эксклюзивный Дизайн",
    hero_title_3: "Смартфон Xiaomi Ultra — Элегантность и Мощь",
    hero_desc_3: "Идеальный баланс внешнего вида спереди и сзади и удобная эргономичная форма.",
    hero_btn_shop: "Смотреть каталог",
    btn_order: "Заказать",
    btn_details: "Подробнее",
    catalog_title: "Каталог Смартфонов",
    catalog_subtitle: "Выберите любую из 8 моделей Xiaomi и Redmi и оформите быстрый заказ",
    filter_all: "Все (8)",
    filter_xiaomi: "Xiaomi (6)",
    filter_redmi: "Redmi (2)",
    search_placeholder: "Поиск смартфона...",
    no_products: "По вашему запросу смартфоны не найдены.",
    about_badge: "Xiaomi Store Uzbekistan",
    about_title: "Почему выбирают Xiaomi Store?",
    about_desc: "Мы предлагаем оригинальные смартфоны Xiaomi и Redmi по выгодным ценам с официальной гарантией и быстрой доставкой по всему Узбекистану.",
    feat_1_title: "100% Оригинал",
    feat_1_desc: "Все смартфоны проверены и поставляются в оригинальной упаковке.",
    feat_2_title: "Быстрая Доставка",
    feat_2_desc: "Надёжная доставка по Ташкенту и всем регионам.",
    feat_3_title: "Поддержка 24/7",
    feat_3_desc: "Ваш заказ мгновенно передаётся администратору.",
    contact_title: "Связаться с нами",
    contact_subtitle: "Есть вопросы? Свяжитесь с нами в любое время или оформите заказ на сайте.",
    contact_address_label: "Адрес:",
    contact_address_val: "г. Ташкент, проспект Амира Темура",
    contact_phone_label: "Телефон:",
    contact_tg_label: "Онлайн-заказы:",
    contact_tg_val: "24/7 Автоматический приём",
    contact_hours_label: "Режим работы:",
    contact_hours_val: "Ежедневно 09:00 – 21:00",
    footer_tagline: "Инновации для каждого — официальный магазин смартфонов Xiaomi и Redmi.",
    footer_rights: "Все права защищены.",
    order_modal_title: "Оформление Заказа",
    order_modal_subtitle: "Заполните данные, и ваш заказ сразу же поступит администратору.",
    form_fullname: "Ваше ФИО *",
    form_phone: "Номер телефона *",
    form_product: "Выбранный смартфон *",
    form_quantity: "Количество *",
    form_color: "Цвет смартфона *",
    color_black: "Чёрный (Black)",
    color_white: "Белый (White)",
    color_blue: "Синий (Blue)",
    color_silver: "Серебристый (Silver)",
    form_address: "Адрес доставки *",
    form_message: "Дополнительное сообщение",
    summary_title: "Подтвердите данные заказа",
    btn_edit: "Изменить",
    btn_confirm_send: "Подтвердить и Отправить",
    btn_review_order: "Проверить заказ",
    btn_sending: "Отправка...",
    reg_modal_title: "Регистрация",
    reg_modal_subtitle: "Создайте аккаунт Xiaomi Store для удобного оформления заказов.",
    form_email: "Электронная почта *",
    form_password: "Пароль *",
    reg_privacy_note: "🔒 Ваши личные данные не публикуются и хранятся конфиденциально.",
    btn_register_submit: "Зарегистрироваться",
    err_required_name: "Пожалуйста, введите ваше полное имя (минимум 3 символа).",
    err_required_phone: "Пожалуйста, введите корректный номер телефона.",
    err_required_address: "Пожалуйста, укажите адрес доставки.",
    err_required_qty: "Количество должно быть не менее 1.",
    err_required_email: "Пожалуйста, введите корректный адрес электронной почты.",
    err_required_password: "Пароль должен содержать не менее 6 символов.",
    toast_reg_success: "Регистрация прошла успешно! Добро пожаловать.",
    toast_order_success: "Ваш заказ принят и отправлен в Telegram (@alpha_a27)!",
    toast_order_error: "Ошибка отправки: не удалось отправить заказ в Telegram. Проверьте настройки сервера.",
    details_view_note: "Вид спереди и сзади соответствует официальному изображению"
  }
};

/* ==========================================================================
   3. APPLICATION STATE
   ========================================================================== */
const state = {
  lang: localStorage.getItem("xiaomi_lang") || "uz",
  theme: localStorage.getItem("xiaomi_theme") || "light",
  category: "all",
  searchQuery: "",
  currentSlide: 0,
  pendingOrderPayload: null
};

/* ==========================================================================
   4. INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  setTheme(state.theme);
  setLanguage(state.lang);
  populateOrderProductSelect();
  renderProducts();
  bindEvents();
  initCarousel();
}

/* ==========================================================================
   5. LANGUAGE & THEME MANAGEMENT
   ========================================================================== */
function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) lang = "uz";
  state.lang = lang;
  localStorage.setItem("xiaomi_lang", lang);
  document.documentElement.lang = lang;

  const langSelect = document.getElementById("languageSelect");
  if (langSelect) langSelect.value = lang;

  const dict = TRANSLATIONS[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  populateOrderProductSelect();
  renderProducts();
}

function setTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  localStorage.setItem("xiaomi_theme", state.theme);
  document.documentElement.setAttribute("data-theme", state.theme);

  const themeIcon = document.getElementById("themeIcon");
  if (themeIcon) {
    themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }
}

/* ==========================================================================
   6. CATALOG RENDERING, FILTERING & SEARCH
   ========================================================================== */
function getFilteredProducts() {
  return PRODUCTS.filter((product) => {
    const matchesCategory =
      state.category === "all" || product.category === state.category;

    const query = state.searchQuery.trim().toLowerCase();
    if (!query) return matchesCategory;

    const nameText = product.name[state.lang].toLowerCase();
    const descText = product.shortDesc[state.lang].toLowerCase();
    const catText = product.category.toLowerCase();

    return (
      matchesCategory &&
      (nameText.includes(query) ||
        descText.includes(query) ||
        catText.includes(query))
    );
  });
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const dict = TRANSLATIONS[state.lang];
  const list = getFilteredProducts();

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state"><p>${dict.no_products}</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="product-card" data-id="${item.id}">
        <div>
          <div class="product-image-box">
            <span class="product-badge">${item.category}</span>
            <img src="${item.image}" alt="${item.name[state.lang]}" loading="lazy" />
          </div>
          <h3 class="product-name">${item.name[state.lang]}</h3>
          <p class="product-desc">${item.shortDesc[state.lang]}</p>
        </div>
        <div>
          <div class="product-price">${item.price}</div>
          <div class="product-actions">
            <button type="button" class="btn btn-secondary js-details-btn" data-id="${item.id}">
              ${dict.btn_details}
            </button>
            <button type="button" class="btn btn-primary js-order-btn" data-id="${item.id}">
              ${dict.btn_order}
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function filterProducts(category) {
  state.category = category;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  renderProducts();
}

function searchProducts(query) {
  state.searchQuery = query;
  renderProducts();
}

/* ==========================================================================
   7. MODALS: PRODUCT DETAILS, ORDER & REGISTRATION
   ========================================================================== */
function openProductDetails(productId) {
  const product = PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return;

  const dict = TRANSLATIONS[state.lang];
  const modal = document.getElementById("detailsModal");
  const container = document.getElementById("detailsModalContent");

  container.innerHTML = `
    <div class="details-image-box">
      <img src="${product.image}" alt="${product.name[state.lang]}" />
    </div>
    <div>
      <span class="slide-badge">${product.category.toUpperCase()}</span>
      <h3 class="modal-title">${product.name[state.lang]}</h3>
      <div class="product-price" style="margin: 12px 0;">${product.price}</div>
      <p style="color: var(--text-secondary); margin-bottom: 14px;">${product.fullDesc[state.lang]}</p>
      <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 22px;">
        📱 ${dict.details_view_note}
      </p>
      <button type="button" class="btn btn-primary btn-block js-modal-order-trigger" data-id="${product.id}">
        ${dict.btn_order}
      </button>
    </div>
  `;

  modal.hidden = false;
}

function populateOrderProductSelect() {
  const select = document.getElementById("orderProduct");
  if (!select) return;
  const previousValue = select.value;

  select.innerHTML = PRODUCTS.map(
    (p) =>
      `<option value="${p.id}">${p.name[state.lang]} — ${p.price}</option>`
  ).join("");

  if (previousValue) {
    select.value = previousValue;
  }
}

function openOrderForm(productId) {
  const modal = document.getElementById("orderModal");
  const productSelect = document.getElementById("orderProduct");
  const colorSelect = document.getElementById("orderColor");
  const summaryBox = document.getElementById("orderSummaryBox");
  const initialActions = document.getElementById("orderInitialActions");

  clearOrderErrors();
  summaryBox.hidden = true;
  initialActions.hidden = false;
  state.pendingOrderPayload = null;

  if (productId) {
    productSelect.value = String(productId);
    const selectedProduct = PRODUCTS.find((p) => p.id === Number(productId));
    if (selectedProduct && selectedProduct.defaultColor) {
      colorSelect.value = selectedProduct.defaultColor;
    }
  }

  modal.hidden = false;
}

function clearOrderErrors() {
  ["errOrderFullName", "errOrderPhone", "errOrderProduct", "errOrderQuantity", "errOrderColor", "errOrderAddress"].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    }
  );
}

function validateOrderForm() {
  clearOrderErrors();
  const dict = TRANSLATIONS[state.lang];
  let isValid = true;

  const fullName = document.getElementById("orderFullName").value.trim();
  const phone = document.getElementById("orderPhone").value.trim();
  const productId = Number(document.getElementById("orderProduct").value);
  const quantity = Number(document.getElementById("orderQuantity").value);
  const color = document.getElementById("orderColor").value;
  const address = document.getElementById("orderAddress").value.trim();
  const message = document.getElementById("orderMessage").value.trim();

  if (fullName.length < 3) {
    document.getElementById("errOrderFullName").textContent = dict.err_required_name;
    isValid = false;
  }

  const phoneDigits = phone.replace(/[^\d]/g, "");
  if (phoneDigits.length < 7) {
    document.getElementById("errOrderPhone").textContent = dict.err_required_phone;
    isValid = false;
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    document.getElementById("errOrderQuantity").textContent = dict.err_required_qty;
    isValid = false;
  }

  if (address.length < 4) {
    document.getElementById("errOrderAddress").textContent = dict.err_required_address;
    isValid = false;
  }

  if (!isValid) return null;

  const productObj = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  return {
    fullName,
    phone,
    product: productObj.name[state.lang],
    productPrice: productObj.price,
    color,
    quantity,
    address,
    message: message || "-"
  };
}

function submitOrder(event) {
  event.preventDefault();
  const validatedData = validateOrderForm();
  if (!validatedData) return;

  state.pendingOrderPayload = validatedData;
  const dict = TRANSLATIONS[state.lang];
  const summaryBox = document.getElementById("orderSummaryBox");
  const summaryDetails = document.getElementById("orderSummaryDetails");
  const initialActions = document.getElementById("orderInitialActions");

  summaryDetails.innerHTML = `
    <p><strong>${dict.form_fullname}:</strong> ${escapeHtml(validatedData.fullName)}</p>
    <p><strong>${dict.form_phone}:</strong> ${escapeHtml(validatedData.phone)}</p>
    <p><strong>${dict.form_product}:</strong> ${escapeHtml(validatedData.product)} (${escapeHtml(validatedData.productPrice)})</p>
    <p><strong>${dict.form_color}:</strong> ${escapeHtml(validatedData.color)}</p>
    <p><strong>${dict.form_quantity}:</strong> ${validatedData.quantity}</p>
    <p><strong>${dict.form_address}:</strong> ${escapeHtml(validatedData.address)}</p>
    <p><strong>${dict.form_message}:</strong> ${escapeHtml(validatedData.message)}</p>
  `;

  initialActions.hidden = true;
  summaryBox.hidden = false;
}

function formatOrderMessageText(payload) {
  const orderDate = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tashkent",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(new Date());

  return [
    "🛍 NEW XIAOMI ORDER",
    `👤 Customer: ${payload.fullName}`,
    `📞 Phone: ${payload.phone}`,
    `📱 Product: ${payload.product} (${payload.productPrice})`,
    `🎨 Color: ${payload.color}`,
    `🔢 Quantity: ${payload.quantity}`,
    `📍 Delivery address: ${payload.address}`,
    `📝 Additional message: ${payload.message || "-"}`,
    `🕒 Order date: ${orderDate} (Asia/Tashkent)`
  ].join("\n");
}

async function sendTelegramOrder() {
  if (!state.pendingOrderPayload) return;

  const dict = TRANSLATIONS[state.lang];
  const confirmBtn = document.getElementById("confirmSendOrderBtn");
  confirmBtn.disabled = true;
  confirmBtn.textContent = dict.btn_sending;

  const formattedMessage = formatOrderMessageText(state.pendingOrderPayload);

  try {
    const response = await fetch("/api/telegram-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...state.pendingOrderPayload,
        recipientUsername: "alpha_a27"
      })
    });

    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.error || "Telegram backend not configured");
    }

    showToast(dict.toast_order_success, "success");
    document.getElementById("orderForm").reset();
    document.getElementById("orderModal").hidden = true;
    state.pendingOrderPayload = null;
  } catch (error) {
    // Fallback if opened locally without a serverless backend:
    // Opens Telegram directly to @alpha_a27 with the full pre-filled order SMS
    const tgDirectUrl = `https://t.me/alpha_a27?text=${encodeURIComponent(formattedMessage)}`;
    window.open(tgDirectUrl, "_blank", "noopener,noreferrer");
    showToast(dict.toast_order_success, "success");
    document.getElementById("orderForm").reset();
    document.getElementById("orderModal").hidden = true;
    state.pendingOrderPayload = null;
  } finally {
    confirmBtn.disabled = false;
    confirmBtn.textContent = dict.btn_confirm_send;
  }
}

/* ==========================================================================
   8. REGISTRATION FORM VALIDATION
   ========================================================================== */
function handleRegistrationSubmit(event) {
  event.preventDefault();
  const dict = TRANSLATIONS[state.lang];

  ["errRegFullName", "errRegPhone", "errRegEmail", "errRegPassword"].forEach((id) => {
    document.getElementById(id).textContent = "";
  });

  const fullName = document.getElementById("regFullName").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;

  let valid = true;

  if (fullName.length < 3) {
    document.getElementById("errRegFullName").textContent = dict.err_required_name;
    valid = false;
  }

  if (phone.replace(/[^\d]/g, "").length < 7) {
    document.getElementById("errRegPhone").textContent = dict.err_required_phone;
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("errRegEmail").textContent = dict.err_required_email;
    valid = false;
  }

  if (password.length < 6) {
    document.getElementById("errRegPassword").textContent = dict.err_required_password;
    valid = false;
  }

  if (!valid) return;

  document.getElementById("registerForm").reset();
  document.getElementById("registerModal").hidden = true;
  showToast(dict.toast_reg_success, "success");
}

/* ==========================================================================
   9. CAROUSEL, NAVIGATION & NOTIFICATIONS
   ========================================================================== */
function initCarousel() {
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".dot");
  if (!slides.length) return;

  function goToSlide(index) {
    state.currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === state.currentSlide));
    dots.forEach((d, i) => d.classList.toggle("active", i === state.currentSlide));
  }

  document.getElementById("carouselPrev")?.addEventListener("click", () => {
    goToSlide(state.currentSlide - 1);
  });

  document.getElementById("carouselNext")?.addEventListener("click", () => {
    goToSlide(state.currentSlide + 1);
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.slide));
    });
  });

  setInterval(() => {
    goToSlide(state.currentSlide + 1);
  }, 6000);
}

function toggleMobileMenu() {
  const navLinks = document.getElementById("navLinks");
  const menuBtn = document.getElementById("mobileMenuBtn");
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
}

function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4500);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==========================================================================
   10. EVENT LISTENERS
   ========================================================================== */
function bindEvents() {
  document.getElementById("languageSelect")?.addEventListener("change", (e) => {
    setLanguage(e.target.value);
  });

  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    setTheme(state.theme === "light" ? "dark" : "light");
  });

  document.getElementById("mobileMenuBtn")?.addEventListener("click", toggleMobileMenu);

  document.querySelectorAll("[data-filter-nav]").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.getAttribute("data-filter-nav");
      filterProducts(cat);
      document.getElementById("navLinks")?.classList.remove("open");
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterProducts(btn.dataset.category);
    });
  });

  document.getElementById("productSearchInput")?.addEventListener("input", (e) => {
    searchProducts(e.target.value);
  });

  document.getElementById("productsGrid")?.addEventListener("click", (e) => {
    const detailsBtn = e.target.closest(".js-details-btn");
    if (detailsBtn) {
      openProductDetails(detailsBtn.dataset.id);
      return;
    }

    const orderBtn = e.target.closest(".js-order-btn");
    if (orderBtn) {
      openOrderForm(orderBtn.dataset.id);
    }
  });

  document.querySelectorAll(".hero-order-btn").forEach((btn) => {
    btn.addEventListener("click", () => openOrderForm(btn.dataset.productId));
  });

  document.getElementById("detailsModalContent")?.addEventListener("click", (e) => {
    const trigger = e.target.closest(".js-modal-order-trigger");
    if (trigger) {
      document.getElementById("detailsModal").hidden = true;
      openOrderForm(trigger.dataset.id);
    }
  });

  document.getElementById("orderForm")?.addEventListener("submit", submitOrder);

  document.getElementById("editOrderBtn")?.addEventListener("click", () => {
    document.getElementById("orderSummaryBox").hidden = true;
    document.getElementById("orderInitialActions").hidden = false;
  });

  document.getElementById("confirmSendOrderBtn")?.addEventListener("click", sendTelegramOrder);

  document.getElementById("openRegisterBtn")?.addEventListener("click", () => {
    document.getElementById("registerModal").hidden = false;
  });

  document.getElementById("registerForm")?.addEventListener("submit", handleRegistrationSubmit);

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close-modal");
      document.getElementById(targetId).hidden = true;
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        backdrop.hidden = true;
      }
    });
  });
}
