import type { ImageMetadata } from "astro";
import peony from "./assets/photos/marka-peony.jpg";
import cossack from "./assets/photos/boris-cossack.jpg";

const portraits = import.meta.glob<{ default: ImageMetadata }>("./assets/masters/*.jpg", { eager: true });
const face = (f: string) => portraits[`./assets/masters/${f}.jpg`]!.default;

export const PHONE = "tel:+380960554044";
export const PHONE_TEXT = "+380 96 055 40 44";
export const INSTAGRAM = "https://www.instagram.com/hard_art_tattoo/";
export const TIKTOK = "https://www.tiktok.com/@hard_art_tattoo";
export const MAP = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вул. Шевченка, 60, Hard Art Tattoo");
export const SOON = "Розділ у розробці";
export const NAV = [
  ["#styles", "Стилі"], ["#works", "Роботи"], ["#coverup", "Перекриття"],
  ["#faq", "Питання"], ["#certificate", "Сертифікат"], ["#contacts", "Контакти"],
] as const;

export interface Master { name: string; photo: ImageMetadata; note?: string; work?: { src: ImageMetadata; alt: string; caption: string } }
const m = (name: string, file: string, rest: Omit<Master, "name" | "photo"> = {}): Master => ({ name, photo: face(file), ...rest });

// Стиль і майстер: підписи сторінки «Майстри». Робота поруч лише там, де авторство видно з відгуку клієнта на сайті.
export const STYLES: { style: string; masters: Master[] }[] = [
  { style: "Акварель", masters: [m("Marka", "marka", {
    note: "«Працюю у техніці акварель, кольорова графіка».",
    work: { src: peony, alt: "Півонія рожевими відтінками на передпліччі, поруч паперовий ескіз тієї самої квітки", caption: "Півонія, робота Marka" } })] },
  { style: "Аніме", masters: [m("Lilinetkor", "lilinetkor")] },
  { style: "Блекворк", masters: [m("Nikita", "nikita")] },
  { style: "Готика", masters: [m("Neo Frost", "neofrost")] },
  { style: "Графіка", masters: [m("Dana", "dana"), m("Parashutich Anna", "parashutich"), m("Tusa", "tusa")] },
  { style: "Етномотиви", masters: [m("Kobieta", "kobieta")] },
  { style: "Кольоровий реалізм", masters: [m("Rostik", "rostik"), m("Max Freeman", "maxfreeman")] },
  { style: "Мікрореалізм", masters: [m("Karyna", "karyna"), m("Asya Ptashka", "ptashka")] },
  { style: "Неотрад", masters: [m("Danko Tattooer", "danko")] },
  { style: "Реалізм", masters: [m("Danko Tattooer", "danko")] },
  { style: "Чорна графіка", masters: [m("Maxi Tattooer", "maxi")] },
  { style: "Різні стилі", masters: [m("Boris", "boris", {
    note: "«Я тато мотанки і сучасного українського татуювання».",
    work: { src: cossack, alt: "Козак у сорочці з червоним поясом і червоним ланцюгом, кольорова робота на спині", caption: "Козак, робота Boris" } })] },
];

// Дослівно з сайту студії; скорочення позначено «…».
export const REVIEWS = [
  { name: "Наталя Федишин", text: "Дуже атмосферна студія. Своє перше тату довірила майстру Анастасії і не прогадала) Робота виконана дуже акуратно, ніжно та безболісно. Щиро рекомендую)" },
  { name: "Yulianna", text: "…Робила поновлення старого тату (лисички), яке спалили мені в салоні лазером, + додатково перекрили шрам. Мені так сподобалась робота, що я прийшла робити нове тату) Я не знала, як саме має виглядати тату, але майстер мене зрозумів з півслова…" },
  { name: "tatiana vel", text: "Робила тату у майстра Марки. Я давно стежила за сторінкою в Інстаграм. І приїхала на тату зі Стамбула. Майстриня готувала ескізи мені дистанційно, враховуючи всі мої побажання…" },
];

export const FAQ = [
  { q: "Боляче робити тату?", a: "Відчуття можуть бути різними: все залежить від місця, розміру тату та твоєї чутливості. Але не хвилюйся: ми працюємо акуратно, з перервами, та при потребі можемо використати знеболення." },
  { q: "Чи безпечно робити тату?", a: "Ми гарантуємо стерильність, перевірені матеріали та безпечну техніку. Перед сеансом майстер оглядає шкіру та переконується, що все підходить для роботи." },
  { q: "Чи можна робити тату неповнолітньому?", a: "Так, можна, але якщо один з батьків прийде з тобою на сеанс. Це не формальність: ми дбаємо про твою безпеку і працюємо лише за правилами." },
  { q: "Чи можна виправити старе тату?", a: "Так, у більшості випадків старе тату можна перекрити або оновити. Рішення ми підбираємо індивідуально: десь достатньо нового ескізу, а десь варто частково видалити попереднє тату лазером. Надішли нам фото свого тату, і ми разом знайдемо найкращий варіант." },
  { q: "Скільки коштує тату?", a: "Надішли ідею, референс або просто опиши задум. Проконсультуємо, запропонуємо варіанти і зорієнтуємо у вартості." },
];
