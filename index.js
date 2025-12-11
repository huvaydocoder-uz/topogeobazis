// Karusel ishlashi
const carousel = document.querySelector(".carousel");
const nextBtn = document.querySelector(".vid2");
const prevBtn = document.querySelector(".vid1");

let scrollAmount = 0;

nextBtn.addEventListener("click", () => {
  scrollAmount += 450;
  carousel.scrollTo({
    left: scrollAmount,
    behavior: "smooth",
  });
  if (scrollAmount > carousel.scrollWidth - carousel.clientWidth) {
    scrollAmount = 0;
  }
});

prevBtn.addEventListener("click", () => {
  scrollAmount -= 450;
  if (scrollAmount < 0) scrollAmount = 0;
  carousel.scrollTo({
    left: scrollAmount,
    behavior: "smooth",
  });
});

// Menyu toggle (mobil)
const menuBtn = document.querySelector(".menu");
const navMenu = document.querySelector("ul");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// Smooth scroll for menu links
document.querySelectorAll('ul li a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    // Close menu if open
    navMenu.classList.remove('open');
  });
});
// Language 

const translations = {
  uz: {
    home: "Bosh sahifa",
    about: "Kompaniya haqida",
    services: "Xizmat turlari",
    advantages: "Afzalliklar",
    contacts: "Aloqa",
    consultation: "Konsultatsiya olish",
    company: "Kompaniya haqida",
    title: "Geodezik izlanishlar va injenerlik o‘lchovlari",
    title2: "Bizning afzalliklarimiz",
    description:
      "Biz to‘liq geodezik xizmatlar spektrini amalga oshiramiz — topografik suratga olishdan tortib injenerlik-qurilish nazoratigacha. Aniqlik, ishonchlilik va zamonaviy uskunalar — ishimizning asosi.",
    description2:
      "Kompaniya “TOPO GEOBAZIS” MCHJ muhandislik-geodeziya ishlari bo‘yicha ixtisoslashgan. Biz hududning topografik o‘lchovlarini, qurilish jarayonlarini nazorat qilishni va har qanday murakkablikdagi loyihalarning geodezik kuzatuvini amalga oshiramiz.",
    description3:
      "Biz zamonaviy uskunalardan foydalanamiz: taxeometrlar va GPS qabul qilgichlar.",
    description4:
      "Biz yuqori aniqlik, mas’uliyat va barcha standartlarga amal qilinishini kafolatlaymiz.",
    profession: "Aniqlik - bizning kasbimiz",
    services: "Xizmat turlari",
    work1: "Topografik tadqiqot",
    work2: "Uchastka chegaralarini belgilash",
    work3: "Qurilish geodezik nazorati",
    work4: "Yakuniy suratga olish",
    work5: "Obyektning geodezik joylashuvi",
    work6: "Hududlarni nivellirlash",
    work7: "Hajm hisoblash",
    advantages_type1: "Aniqlik",
    advantages_type2: "Tezlik",
    advantages_type3: "Tajriba",
    advantages_type4: "Zamonaviy uskunalar",
    advantages_type5: "Mas'uliyat",
    advantages_type6: "Sifat nazorati",
    contact: "Kontaktlar",
    phone: "Telefon",
    email: "Elektron pochta",
    address: "Manzil",
    address_name: "Buxoro viloyati, Buxoro shahri, Hofiz Tanish Buxoriy ko'chasi 12/50",
    location: "Google Xaritalardagi joylashuvimiz",
    law: `© 2025 OOO "TOPO GEOBAZIS" Barcha huquqlar himoyalangan.`,
    social: "Bizning ijtimoiy tarmoqlardagi sahifalarimiz",
  },

  ru: {
    home: "Главная",
    about: "О компании",
    services: "Виды услуг",
    advantages: "Преимущества",
    contacts: "Контакты",
    consultation: "Заказать консультацию",
    company: "О компании",
    title: "Геодезические изыскания и инженерные измерения",
    title2: "Наши преимущества",
    description:
      "Мы выполняем полный спектр геодезических услуг — от топографической съёмки до инженерно-строительного контроля. Точность, надёжность и современное оборудование — основа нашей работы.",
    description2:
      "Компания ООО “TOPO GEOBAZIS” специализируется на инженерно-геодезических работах. Мы выполняем топографическую съёмку местности, контроль строительства и геодезическое сопровождение проектов любой сложности.",
    description3:
      `Используем современное оборудование: тахеометры и GPS-приёмники.`,
    description4:
      "Мы гарантируем высокую точность, ответственность и соблюдение всех стандартов.",
    profession: "Точность — наша профессия",
    services: "Виды услуг",
    work1: "Топографическая съёмка",
    work2: "Вынос границ участка",
    work3: "Геодезический контроль строительства",
    work4: "Исполнительная съёмка",
    work5: "Геодезическая привязка объектов",
    work6: "Нивелирование территорий",
    work7: "Расчёт объёма",
    advantages_type1: "Точность",
    advantages_type2: "Скорость",
    advantages_type3: "Опыт",
    advantages_type4: "Современное оборудование",
    advantages_type5: "Ответственность",
    advantages_type6: "Контроль качества",
    contact: "Контакты",
    phone: "Телефон",
    email: "Почта",
    address: "Адрес",
    address_name: "Бухарская область, город Бухара, улица Хафиза Таниша Бухария 12/50",
    location: "Наш локация в Google Карты",
    law: `© 2025 OOO "TOPO GEOBAZIS" Все права защищены.`,
    social: "Мы в социальное сетях",
  },

  en: {
    home: "Home",
    about: "About Us",
    services: "Services",
    advantages: "Advantages",
    contacts: "Contacts",
    consultation: "Order consultation",
    company: "About the company",
    title: "Geodetic surveys and engineering measurements",
    title2: "Our advantages",
    description:
      "We provide a full range of geodetic services — from topographic surveying to engineering and construction control. Accuracy, reliability, and modern equipment are the foundation of our work.",
    description2:
      "The company “TOPO GEOBAZIS LLC” specializes in engineering and geodetic services. We provide topographic surveying, construction monitoring, and geodetic support for projects of any complexity.",
    description3:
      "We use modern equipment such as total stations and GPS receivers.",
    description4:
      "We guarantee high accuracy, reliability, and full compliance with all standards.",
    profession: "Precision - is our profession",
    services: "Types of services",
    work1: "Topographic Survey",
    work2: "Land Boundary Marking",
    work3: "Construction Geodetic Control",
    work4: "As-Built Survey",
    work5: "Geodetic Positioning of Objects",
    work6: "Leveling (Height Measurement)",
    work7: "Volume Calculation",
    advantages_type1: "Accuracy",
    advantages_type2: "Speed",
    advantages_type3: "Experience",
    advantages_type4: "Modern equipment",
    advantages_type5: "Responsibility",
    advantages_type6: "Quality control",
    contact: "Contacts",
    phone: "Phone",
    email: "E-mail",
    address: "Address",
    address_name: "Bukhara region, Bukhara city, Hafiz Tanish Bukhariy street 12/50",
    location: "Our location on Google Maps",
    law: `© 2025 OOO "TOPO GEOBAZIS" All rights reserved.`,
    social: "We are on social networks.",
  },
};

const languageSelect = document.getElementById("language-select");
const contentElements = document.querySelectorAll("[data-lang-key]");

function setLanguage(lang) {
  contentElements.forEach((element) => {
    const key = element.dataset.langKey;
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
      element.dataset.activeLang = "true"; // Mark as active
    } else {
      element.dataset.activeLang = "false"; // Mark as inactive
    }
  });
}
const storedLang = localStorage.getItem("userLanguage") || "en";
languageSelect.value = storedLang;
setLanguage(storedLang);

// Event listener for language change
languageSelect.addEventListener("change", (event) => {
  const newLang = event.target.value;
  localStorage.setItem("userLanguage", newLang);
  setLanguage(newLang);
});
