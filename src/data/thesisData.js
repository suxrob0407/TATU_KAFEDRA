// src/data/thesisData.js

export const TYPES = [
  { id: "kunduzgi", label: "Kunduzgi" },
  { id: "sirtqi", label: "Sirtqi" },
  { id: "talaba", label: "Talaba" },
];

// --- Word fayldagi struktura: rahbarlar bo‘yicha guruhlarga bo‘lingan ma'lumotlar ---
const GROUPS_BY_TYPE = {
  kunduzgi: [
    {
      number: 1,
      leaderMain: "Jamolov X.M",
      rows: [
        {
          leaderInner: "Jamolov X.M",
          topicUz:
            "Talabalarning o‘quv davomati nazorat qilish va boshqarishning avtomatlashtirilgan tizimini ishlab chiqish",
          topicEn:
            "Developing an automated system for monitoring and managing student attendance",
          topicRu:
            "Разработка автоматизированной системы контроля и управления посещаемостью студентов",
          group: "214-22 KII",
          student: "Raxmatullayev Azizbek Akmal o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "Jamolov X.M",
          topicUz:
            "Swift va sun’iy intellekt asosida o‘quv jarayonini rejalashtirishni avtomatlashtiruvchi mobil tizimni ishlab chiqish",
          topicEn:
            "Developing a mobile system that automates study planning based on Swift and artificial intelligence",
          topicRu:
            "Разработка мобильной системы автоматизации планирования учебного процесса на основе Swift и искусственного интеллекта",
          group: "214-22 KII",
          student: "Mahmudov Shavkatbek Doniyor o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "Jamolov X.M",
          topicUz:
            "Gidrogeokimyoviy signallarni uzluksiz o‘lchash uchun aqlli sensor avtokalibrovka tizimini ishlab chiqish",
          topicEn:
            "Developing a smart sensor auto-calibration system for continuous measurement of hydro-geochemical signals",
          topicRu:
            "Разработка интеллектуальной системы авто-калибровки датчиков для непрерывного измерения гидро-геохимических сигналов",
          group: "231-22 KII",
          student: "Ileshov Yernar Serik o‘g‘li",
          status: "green",
        },
        {
          leaderInner: "Jamolov X.M",
          topicUz:
            "NDVI differensial xaritalari asosida sho‘rlanish darajasining ekin o‘sishga ta’sirini baholovchi axborot-tahlil tizimini ishlab chiqish",
          topicEn:
            "Developing an information-analytical system assessing the impact of salinity on crop growth using NDVI differential maps",
          topicRu:
            "Разработка информационно-аналитической системы оценки влияния засоления на рост культур на основе дифференциальных карт NDVI",
          group: "231-22 KII",
          student: "Xolmurodov Abdukarim Abduvaliyevich",
          status: "yellow",
        },
      ],
    },
    {
      number: 2,
      leaderMain: "Achilov B.S",
      rows: [
        {
          leaderInner: "Achilov B.S",
          topicUz:
            "Avtomaktab uchun progressni server orqali sinxronlashtiruvchi va natijalarni tahlil qiluvchi kross-platforma tizimini ishlab chiqish",
          topicEn:
            "Developing a cross-platform system for synchronizing student progress and analyzing results for driving schools",
          topicRu:
            "Разработка кроссплатформенной системы синхронизации прогресса и анализа результатов для автошкол",
          group: "230-22 KII",
          student: "Abdufattorov Jamshidmurod Abdulali o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "Achilov B.S",
          topicUz:
            "Kliyent–server arxitekturasi asoslangan avtomaktab uchun masshtablanadigan axborot tizimini yaratish",
          topicEn:
            "Creating a scalable information system for driving schools based on client–server architecture",
          topicRu:
            "Создание масштабируемой информационной системы для автошкол на основе клиент-серверной архитектуры",
          group: "230-22 KII",
          student: "Mustafayev Shouhrux Omonboevich",
          status: "default",
        },
        {
          leaderInner: "Achilov B.S",
          topicUz:
            "Geoma’lumotlarni dala sharoitida yig‘ish uchun mobil dasturiy tizimini ishlab chiqish",
          topicEn:
            "Developing a mobile software system for collecting geospatial data in field conditions",
          topicRu:
            "Разработка мобильной программной системы для сбора геоданных в полевых условиях",
          group: "221-22 KII",
          student: "Fozilov Muxammad Fozilbek Otabekovich",
          status: "yellow",
        },
      ],
    },
    {
      number: 3,
      leaderMain: "Norboyeva M.R",
      rows: [
        {
          leaderInner: "Norboyeva M.R",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "211-22Klo'",
          student: "Xasanov Diyorbek Tadjibay o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "Norboyeva M.R",
          topicUz:
            "Kuryerlik va yetkazib berish jarayonlarini boshqarishning axborot tizimini loyihalash va ishlab chiqish",
          topicEn:
            "Designing and developing an information system for managing courier and delivery processes",
          topicRu:
            "Проектирование и разработка информационной системы управления курьерскими и доставочными процессами",
          group: "211-22Klo'",
          student: "Turoqova Kamola Jaxon qizi",
          status: "yellow",
        },
        {
          leaderInner: "Norboyeva M.R",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "211-22Klo'",
          student: "Mirzatillayeva Charos Murat qizi",
          status: "default",
        },
        {
          leaderInner: "Norboyeva M.R",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "211-22Klo'",
          student: "Xushnudov Aziz Davron o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "Norboyeva M.R",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "211-22Klo'",
          student: "Mirzaliyev Shohjaxon Abdumajid o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "Norboyeva M.R",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "211-22Klo'",
          student: "G‘aniyev Qahramon Valijon o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "Norboyeva M.R",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "211-22Klo'",
          student: "Abduqodirov Abdullatif Abdusattor o‘g‘li",
          status: "default",
        },
      ],
    },
    {
      number: 4,
      leaderMain: "J.B.Karimberdiyev",
      rows: [
        {
          leaderInner: "J.B.Karimberdiyev",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "211-22Klo'",
          student: "O‘tkurov Elyorbek Abdumutalib o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "J.B.Karimberdiyev",
          topicUz:
            "Onlayn ta’lim platformalarida talab faoliyatini tahlil qilish va natijalarni bashoratlovchi model dasturiy-ta’minotini ishlab chiqish",
          topicEn:
            "Developing a predictive model for analyzing student activity on online educational platforms",
          topicRu:
            "Разработка программной модели для анализа активности студентов и прогнозирования результатов на онлайн-платформах",
          group: "214-22 KII",
          student: "Bozorov Zoirbek Zokirjon o‘g‘li",
          status: "yellow",
        },
        {
          leaderInner: "J.B.Karimberdiyev",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "231-22 KII",
          student: "Vaxobov Xushnudbek Musajon o‘g‘li",
          status: "default",
        },
      ],
    },
    {
      number: 5,
      leaderMain: "Atadjanova Nozima",
      rows: [
        {
          leaderInner: "Atadjanova Nozima",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "210-22Klo'",
          student: "Jumanov Rustam Abdulla o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "Atadjanova Nozima",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "210-22Klo'",
          student: "Primazarov Begali Obid o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "Atadjanova Nozima",
          topicUz:
            "Sportchining yuklama monitoring jarayonini monitoring qiluvchi mobil ilovani ishlab chiqish",
          topicEn:
            "Developing a mobile application for monitoring athlete workload adaptation",
          topicRu:
            "Разработка мобильного приложения для мониторинга адаптации нагрузки спортсмена",
          group: "214-22 KII",
          student: "Islomjonov Donyor Dilshod o‘g‘li",
          status: "yellow",
        },
      ],
    },
    {
      number: 6,
      leaderMain: "Sabitxanova Narina Axromovna",
      rows: [
        {
          leaderInner: "Sabitxanova Narina Axromovna",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "231-22 KII",
          student: "Kornaxov Igor Alekseevich",
          status: "default",
        },
        // ... qolgan qatorlar shu formatda
      ],
    },
    {
      number: 7,
      leaderMain: "G‘ulomov Doniyor Zaynobiddin o‘g‘li",
      rows: [
        {
          leaderInner: "G‘ulomov Doniyor Zaynobiddin o‘g‘li",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "231-22 KII",
          student: "Shavkatov Behzod Sherzod o‘g‘li",
          status: "default",
        },
        {
          leaderInner: "G‘ulomov Doniyor Zaynobiddin o‘g‘li",
          topicUz: "",
          topicEn: "",
          topicRu: "",
          group: "231-22 KII",
          student: "Unknown student 1",
          status: "red",
        },
        // qolgan qatorlar...
      ],
    },
  ],
  sirtqi: [],
  talaba: [],
};

// Guruhlarni tekislash
function buildFlatRows(groups) {
  const result = [];
  groups.forEach((g) => {
    g.rows.forEach((row, idx) => {
      result.push({
        uid: `${g.number}-${idx + 1}`,
        groupNumber: g.number,
        leaderMain: g.leaderMain,
        ...row,
      });
    });
  });
  return result;
}

export const INITIAL_ROWS_BY_TYPE = {
  kunduzgi: buildFlatRows(GROUPS_BY_TYPE.kunduzgi),
  sirtqi: buildFlatRows(GROUPS_BY_TYPE.sirtqi),
  talaba: buildFlatRows(GROUPS_BY_TYPE.talaba),
};
