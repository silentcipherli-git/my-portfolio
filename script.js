const circles = document.querySelectorAll(".circles .circle");
let positions = [0, 1, 2];
let timer;

function render() {
  circles.forEach((c, i) => c.dataset.pos = positions[i]);
}

function rotate() {
  positions = positions.map(p => (p + 1) % 3);
  render();
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(rotate, 4000);
}

circles.forEach((c, i) => {
  c.addEventListener("click", () => {
    const shift = (1 - positions[i] + 3) % 3;
    positions = positions.map(p => (p + shift) % 3);
    render();
    startTimer();
  });
});

render();
startTimer();


 const translations = {
  ua: {
    home: "Головна", portfolio: "Портфоліо", skills: "Навички", about: "Про мене", contacts: "Контакти",
    ideas: "Перетворюю ідеї на цифровий досвід", more: "Більше",
    about_text: "Я дизайнерка, яка перетворює ідеї на чисті, змістовні та незабутні цифрові рішення. Люблю досліджувати візуальні деталі й створювати дизайн, який не лише гарно виглядає, а й приємний у використанні.",
    address: "Adresse", open: "Відкрити",
    n_title: "Дизайн сайту студії манікюру",
    n_text: "Створила сайт для nail-студії з акцентом на простоту, зрозумілість і зручну навігацію. Основним завданням було зробити інтуїтивний інтерфейс, у якому користувач легко знайде галерею робіт, запис на прийом і перемикання мови.",
    n_skills_title: "Освоєні навички та рішення:",
    n_skills: "Підбір типографіки та створення ієрархії тексту.<br>UI-дизайн і візуальна узгодженість.<br>Створення інтерактивних станів кнопок.<br>Зрозуміла навігація.<br>UX-структура та організація контенту.",
    b_title: "Дизайн сайту пекарні<br>Мій перший дизайнерський проєкт.",
    b_text: "Створила дизайн сайту пекарні в теплій, затишній стилістиці. Основний акцент — великі картки товарів із реальними фотографіями (не згенерованими ШІ), помітними цінами та зручним переглядом продукції.",
    b_skills: "<strong>Навички:</strong> кольорова палітра, дизайн карток товарів, типографіка, візуальна ієрархія та презентація продукції.",
    skills_title: "Мої навички", hint: "Потягни, щоб обертати"
  },
  en: {
    home: "Home", portfolio: "Portfolio", skills: "Skills", about: "About me", contacts: "Contact",
    ideas: "I turn ideas into digital experiences", more: "More",
    about_text: "I am a designer who turns ideas into clean, meaningful and memorable digital solutions. I love exploring visual details and creating design that not only looks good but is also pleasant to use.",
    address: "Address", open: "Open",
    n_title: "Nail studio website design",
    n_text: "I created a website for a nail studio with a focus on simplicity, clarity and easy navigation. The main goal was to build an intuitive interface where users can easily find the gallery of works, book an appointment and switch the language.",
    n_skills_title: "Skills and solutions:",
    n_skills: "Choosing typography and building text hierarchy.<br>UI design and visual consistency.<br>Creating interactive button states.<br>Clear navigation.<br>UX structure and content organization.",
    b_title: "Bakery website design<br>My first design project.",
    b_text: "I designed a website for a bakery in a warm, cozy style. The main focus is large product cards with real photos (not AI-generated), clear prices and easy product browsing.",
    b_skills: "<strong>Skills:</strong> color palette, product card design, typography, visual hierarchy and product presentation.",
    skills_title: "My skills", hint: "Drag to rotate"
  },
  de: {
    home: "Startseite", portfolio: "Portfolio", skills: "Fähigkeiten", about: "Über mich", contacts: "Kontakt",
    ideas: "Ich verwandle Ideen in digitale Erlebnisse", more: "Mehr",
    about_text: "Ich bin Designerin und verwandle Ideen in klare, aussagekräftige und unvergessliche digitale Lösungen. Ich erforsche gerne visuelle Details und gestalte Designs, die nicht nur gut aussehen, sondern sich auch angenehm nutzen lassen.",
    address: "Adresse", open: "Öffnen",
    n_title: "Webdesign für ein Nagelstudio",
    n_text: "Ich habe eine Website für ein Nagelstudio gestaltet, mit Fokus auf Einfachheit, Verständlichkeit und eine bequeme Navigation. Die Hauptaufgabe war eine intuitive Oberfläche, auf der Nutzer die Galerie, die Terminbuchung und den Sprachwechsel leicht finden.",
    n_skills_title: "Erworbene Fähigkeiten und Lösungen:",
    n_skills: "Auswahl der Typografie und Aufbau der Texthierarchie.<br>UI-Design und visuelle Konsistenz.<br>Gestaltung interaktiver Button-Zustände.<br>Verständliche Navigation.<br>UX-Struktur und Organisation der Inhalte.",
    b_title: "Webdesign für eine Bäckerei<br>Mein erstes Designprojekt.",
    b_text: "Ich habe das Design einer Bäckerei-Website in warmer, gemütlicher Optik gestaltet. Der Schwerpunkt liegt auf großen Produktkarten mit echten Fotos (nicht KI-generiert), gut sichtbaren Preisen und einer übersichtlichen Produktansicht.",
    b_skills: "<strong>Fähigkeiten:</strong> Farbpalette, Gestaltung von Produktkarten, Typografie, visuelle Hierarchie und Produktpräsentation.",
    skills_title: "Meine Fähigkeiten", hint: "Zum Drehen ziehen"
  }
};

const langs = ["ua", "en", "de"];
let lang = localStorage.getItem("lang") || "ua";

function setLang(l) {
  lang = l;
  document.documentElement.lang = l === "ua" ? "uk" : l;
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const text = translations[l][el.dataset.i18n];
    if (text !== undefined) el.innerHTML = text;
  });
  const btn = document.querySelector(".lang-btn");
  if (btn) btn.textContent = l.toUpperCase();
  localStorage.setItem("lang", l);
}

const langBtn = document.querySelector(".lang-btn");
if (langBtn) {
  langBtn.addEventListener("click", function () {
    setLang(langs[(langs.indexOf(lang) + 1) % 3]);
  });
}

setLang(lang);