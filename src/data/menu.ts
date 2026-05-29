import type { Lang } from "@/data/translations";

export type LocalizedText = Record<Lang, string>;

export type MenuItem = {
  id: number;
  name: LocalizedText;
  price: number;
  desc: LocalizedText;
  image: string;
};

export type MenuCategory = {
  id: "rolls" | "hot" | "snacks";
  title: LocalizedText;
  time: string;
};

export type MenuSection = {
  id: string;
  title: LocalizedText;
  category: MenuCategory["id"];
  items: MenuItem[];
};

export const getText = (text: LocalizedText, lang: Lang) => text[lang];

export const categories: MenuCategory[] = [
  {
    id: "rolls",
    title: {
      ru: "Роллы",
      en: "Rolls",
      uz: "Rollar",
    },
    time: "10.00 A.M - 2.00 A.M",
  },
  {
    id: "hot",
    title: {
      ru: "Горячие блюда",
      en: "Hot dishes",
      uz: "Issiq taomlar",
    },
    time: "10.00 A.M - 2.00 A.M",
  },
  {
    id: "snacks",
    title: {
      ru: "Закуски",
      en: "Snacks",
      uz: "Gazaklar",
    },
    time: "10.00 A.M - 2.00 A.M",
  },
];

export const menuSections: MenuSection[] = [
  {
    id: "baked-rolls",
    title: {
      ru: "Запеченные роллы",
      en: "Baked rolls",
      uz: "Pishirilgan rollar",
    },
    category: "rolls",
    items: [
      {
        id: 1,
        name: {
          ru: "Чикен Чили",
          en: "Chicken Chili",
          uz: "Chicken Chili",
        },
        price: 35000,
        desc: {
          ru: "Сливочный сыр. Айсберг. Огурец. Курица. Сладкий чили",
          en: "Cream cheese, iceberg lettuce, cucumber, chicken, sweet chili",
          uz: "Qaymoqli pishloq, aysberg, bodring, tovuq, shirin chili",
        },
        image: "/chickenchili.jpg",
      },
      {
        id: 2,
        name: {
          ru: "Запеченный Ролл",
          en: "Baked Roll",
          uz: "Pishirilgan Roll",
        },
        price: 38000,
        desc: {
          ru: "Сливочный сыр. Айсберг. Огурец. Яблоко. Курица. Терияки",
          en: "Cream cheese, iceberg lettuce, cucumber, apple, chicken, teriyaki",
          uz: "Qaymoqli pishloq, aysberg, bodring, olma, tovuq, teriyaki",
        },
        image: "/baked.jpg",
      },
      {
        id: 3,
        name: {
          ru: "Чикен Чиз",
          en: "Chicken Cheese",
          uz: "Chicken Cheese",
        },
        price: 35000,
        desc: {
          ru: "Сливочный сыр. Огурец. Курица. Пармезан. Терияки",
          en: "Cream cheese, cucumber, chicken, parmesan, teriyaki",
          uz: "Qaymoqli pishloq, bodring, tovuq, parmesan, teriyaki",
        },
        image: "/chickencheese.jpg",
      },
      {
        id: 4,
        name: {
          ru: "Салмон",
          en: "Salmon",
          uz: "Salmon",
        },
        price: 60000,
        desc: {
          ru: "Сливочный сыр. Айсберг. Огурец. Масаго. Лосось. Зеленый лук",
          en: "Cream cheese, iceberg lettuce, cucumber, masago, salmon, green onion",
          uz: "Qaymoqli pishloq, aysberg, bodring, masago, losos, ko‘k piyoz",
        },
        image: "/salmon.jpg",
      },
      {
        id: 5,
        name: {
          ru: "Салмон Чиз",
          en: "Salmon Cheese",
          uz: "Salmon Cheese",
        },
        price: 60000,
        desc: {
          ru: "Сливочный сыр. Авокадо. Салат Ромен. Кранч. Лосось. Гауда",
          en: "Cream cheese, avocado, romaine lettuce, crunch, salmon, gouda",
          uz: "Qaymoqli pishloq, avokado, romen salati, kranch, losos, gauda",
        },
        image: "/salmoncheese.jpg",
      },
      {
        id: 6,
        name: {
          ru: "Опаленный Угорь",
          en: "Seared Eel",
          uz: "Kuydirilgan Ugor",
        },
        price: 55000,
        desc: {
          ru: "Огурец. Айсберг. Кунжут. Угорь. Спайси соус. Унаги",
          en: "Cucumber, iceberg lettuce, sesame, eel, spicy sauce, unagi",
          uz: "Bodring, aysberg, kunjut, ugor, achchiq sous, unagi",
        },
        image: "/scorchedeel.jpg",
      },
    ],
  },
  {
    id: "fried-rolls",
    title: {
      ru: "Жареные роллы",
      en: "Fried rolls",
      uz: "Qovurilgan rollar",
    },
    category: "rolls",
    items: [
      {
        id: 7,
        name: {
          ru: "Темпура",
          en: "Tempura",
          uz: "Tempura",
        },
        price: 40000,
        desc: {
          ru: "Огурец. Сливочный сыр. Курица. Унаги. Кляр. Кунжут",
          en: "Cucumber, cream cheese, chicken, unagi, batter, sesame",
          uz: "Bodring, qaymoqli pishloq, tovuq, unagi, klyar, kunjut",
        },
        image: "/tempura.jpg",
      },
      {
        id: 8,
        name: {
          ru: "Темпура Чили",
          en: "Tempura Chili",
          uz: "Tempura Chili",
        },
        price: 40000,
        desc: {
          ru: "Огурец. Сливочный сыр. Курица. Чили майо. Кунжут. Кляр",
          en: "Cucumber, cream cheese, chicken, chili mayo, sesame, batter",
          uz: "Bodring, qaymoqli pishloq, tovuq, chili mayo, kunjut, klyar",
        },
        image: "/tempurachili.jpg",
      },
      {
        id: 9,
        name: {
          ru: "Темпура Фиш",
          en: "Tempura Fish",
          uz: "Tempura Fish",
        },
        price: 70000,
        desc: {
          ru: "Огурец. Сливочный сыр. Лосось. Угорь. Унаги. Кунжут",
          en: "Cucumber, cream cheese, salmon, eel, unagi, sesame",
          uz: "Bodring, qaymoqli pishloq, losos, ugor, unagi, kunjut",
        },
        image: "/tempurafish.jpg",
      },
    ],
  },
  {
    id: "classic-rolls",
    title: {
      ru: "Роллы",
      en: "Classic rolls",
      uz: "Klassik rollar",
    },
    category: "rolls",
    items: [
      {
        id: 10,
        name: {
          ru: "Филадельфия",
          en: "Philadelphia",
          uz: "Filadelfiya",
        },
        price: 70000,
        desc: {
          ru: "Огурец. Сливочный сыр. Лосось. Терияки",
          en: "Cucumber, cream cheese, salmon, teriyaki",
          uz: "Bodring, qaymoqli pishloq, losos, teriyaki",
        },
        image: "/philadelphia.jpg",
      },
      {
        id: 11,
        name: {
          ru: "Филадельфия с Угрем",
          en: "Philadelphia with Eel",
          uz: "Ugorli Filadelfiya",
        },
        price: 70000,
        desc: {
          ru: "Сливочный сыр. Угорь. Унаги чиз. Кунжут",
          en: "Cream cheese, eel, unagi cheese, sesame",
          uz: "Qaymoqli pishloq, ugor, unagi cheese, kunjut",
        },
        image: "/philadelphiaeel.jpg",
      },
      {
        id: 12,
        name: {
          ru: "Филадельфия Опаленная",
          en: "Seared Philadelphia",
          uz: "Kuydirilgan Filadelfiya",
        },
        price: 75000,
        desc: {
          ru: "Сливочный сыр. Огурец. Авокадо. Лосось. Плавленный сыр",
          en: "Cream cheese, cucumber, avocado, salmon, melted cheese",
          uz: "Qaymoqli pishloq, bodring, avokado, losos, eritilgan pishloq",
        },
        image: "/scorchedphiladelphia.jpg",
      },
      {
        id: 13,
        name: {
          ru: "Калифорния",
          en: "California",
          uz: "Kaliforniya",
        },
        price: 60000,
        desc: {
          ru: "Снежный краб. Авокадо. Масаго",
          en: "Snow crab, avocado, masago",
          uz: "Qor krabi, avokado, masago",
        },
        image: "/california.jpg",
      },
      {
        id: 14,
        name: {
          ru: "Спайси Курица",
          en: "Spicy Chicken",
          uz: "Achchiq Tovuqli Roll",
        },
        price: 37000,
        desc: {
          ru: "Курица. Спайси соус. Кунжут. Шрирача",
          en: "Chicken, spicy sauce, sesame, sriracha",
          uz: "Tovuq, achchiq sous, kunjut, sriracha",
        },
        image: "/spicychicken.jpg",
      },
      {
        id: 15,
        name: {
          ru: "Криспи",
          en: "Crispy",
          uz: "Krispi",
        },
        price: 37000,
        desc: {
          ru: "Сливочный сыр. Курица. Айсберг. Огурец. Кунжут",
          en: "Cream cheese, chicken, iceberg lettuce, cucumber, sesame",
          uz: "Qaymoqli pishloq, tovuq, aysberg, bodring, kunjut",
        },
        image: "/krispy.jpg",
      },
    ],
  },
  {
    id: "onigiri",
    title: {
      ru: "Онигири",
      en: "Onigiri",
      uz: "Onigiri",
    },
    category: "rolls",
    items: [
      {
        id: 16,
        name: {
          ru: "Онигири с Курицей",
          en: "Chicken Onigiri",
          uz: "Tovuqli Onigiri",
        },
        price: 12000,
        desc: {
          ru: "Рис, нори, курица",
          en: "Rice, nori, chicken",
          uz: "Guruch, nori, tovuq",
        },
        image: "/onigirichicken.jpg",
      },
      {
        id: 17,
        name: {
          ru: "Онигири с Лососем",
          en: "Salmon Onigiri",
          uz: "Lososli Onigiri",
        },
        price: 25000,
        desc: {
          ru: "Рис, нори, лосось",
          en: "Rice, nori, salmon",
          uz: "Guruch, nori, losos",
        },
        image: "/onigirisalmon.jpg",
      },
      {
        id: 18,
        name: {
          ru: "Онигири с Угрем",
          en: "Eel Onigiri",
          uz: "Ugorli Onigiri",
        },
        price: 20000,
        desc: {
          ru: "Рис, нори, угорь",
          en: "Rice, nori, eel",
          uz: "Guruch, nori, ugor",
        },
        image: "/onigirieel.jpg",
      },
    ],
  },
  {
    id: "soups",
    title: {
      ru: "Супы",
      en: "Soups",
      uz: "Sho‘rvalar",
    },
    category: "hot",
    items: [
      {
        id: 101,
        name: {
          ru: "Мисо суп",
          en: "Miso Soup",
          uz: "Miso sho‘rva",
        },
        price: 22000,
        desc: {
          ru: "Мисо паста, тофу, водоросли вакаме, зеленый лук",
          en: "Miso paste, tofu, wakame seaweed, green onion",
          uz: "Miso pastasi, tofu, vakame suv o‘tlari, ko‘k piyoz",
        },
        image: "/sushi_main.jpg",
      },
      {
        id: 102,
        name: {
          ru: "Рамен с курицей",
          en: "Chicken Ramen",
          uz: "Tovuqli ramen",
        },
        price: 48000,
        desc: {
          ru: "Лапша, курица, яйцо, овощи, бульон",
          en: "Noodles, chicken, egg, vegetables, broth",
          uz: "Ugra, tovuq, tuxum, sabzavotlar, bulyon",
        },
        image: "/sushi_main.jpg",
      },
    ],
  },
  {
    id: "wok",
    title: {
      ru: "Вок / Лапша",
      en: "Wok / Noodles",
      uz: "Wok / Ugra",
    },
    category: "hot",
    items: [
      {
        id: 103,
        name: {
          ru: "Удон с курицей",
          en: "Chicken Udon",
          uz: "Tovuqli udon",
        },
        price: 45000,
        desc: {
          ru: "Лапша удон, курица, овощи, соус терияки",
          en: "Udon noodles, chicken, vegetables, teriyaki sauce",
          uz: "Udon ugrasi, tovuq, sabzavotlar, teriyaki sousi",
        },
        image: "/sushi_main.jpg",
      },
      {
        id: 104,
        name: {
          ru: "Соба с говядиной",
          en: "Beef Soba",
          uz: "Mol go‘shtli soba",
        },
        price: 55000,
        desc: {
          ru: "Гречневая лапша, говядина, овощи, кунжут",
          en: "Buckwheat noodles, beef, vegetables, sesame",
          uz: "Grechka ugrasi, mol go‘shti, sabzavotlar, kunjut",
        },
        image: "/sushi_main.jpg",
      },
    ],
  },
  {
    id: "rice",
    title: {
      ru: "Рис",
      en: "Rice",
      uz: "Guruch",
    },
    category: "hot",
    items: [
      {
        id: 105,
        name: {
          ru: "Жареный рис с креветками",
          en: "Fried Rice with Shrimp",
          uz: "Krevetkali qovurilgan guruch",
        },
        price: 50000,
        desc: {
          ru: "Рис, креветки, яйцо, овощи, соевый соус",
          en: "Rice, shrimp, egg, vegetables, soy sauce",
          uz: "Guruch, krevetka, tuxum, sabzavotlar, soya sousi",
        },
        image: "/sushi_main.jpg",
      },
      {
        id: 106,
        name: {
          ru: "Рис с курицей терияки",
          en: "Rice with Teriyaki Chicken",
          uz: "Teriyaki tovuqli guruch",
        },
        price: 42000,
        desc: {
          ru: "Рис, курица, соус терияки, кунжут",
          en: "Rice, chicken, teriyaki sauce, sesame",
          uz: "Guruch, tovuq, teriyaki sousi, kunjut",
        },
        image: "/sushi_main.jpg",
      },
    ],
  },
  {
    id: "salads",
    title: {
      ru: "Салаты",
      en: "Salads",
      uz: "Salatlar",
    },
    category: "snacks",
    items: [
      {
        id: 201,
        name: {
          ru: "Салат Чука",
          en: "Chuka Salad",
          uz: "Chuka salati",
        },
        price: 28000,
        desc: {
          ru: "Водоросли чука, ореховый соус, кунжут",
          en: "Chuka seaweed, nut sauce, sesame",
          uz: "Chuka suv o‘tlari, yong‘oq sousi, kunjut",
        },
        image: "/sushi_main.jpg",
      },
      {
        id: 202,
        name: {
          ru: "Салат с лососем",
          en: "Salmon Salad",
          uz: "Lososli salat",
        },
        price: 45000,
        desc: {
          ru: "Лосось, айсберг, авокадо, огурец",
          en: "Salmon, iceberg lettuce, avocado, cucumber",
          uz: "Losos, aysberg, avokado, bodring",
        },
        image: "/sushi_main.jpg",
      },
    ],
  },
  {
    id: "sashimi",
    title: {
      ru: "Сашими",
      en: "Sashimi",
      uz: "Sashimi",
    },
    category: "snacks",
    items: [
      {
        id: 203,
        name: {
          ru: "Сашими Лосось",
          en: "Salmon Sashimi",
          uz: "Losos sashimi",
        },
        price: 60000,
        desc: {
          ru: "Свежий лосось, васаби, имбирь",
          en: "Fresh salmon, wasabi, ginger",
          uz: "Yangi losos, vasabi, zanjabil",
        },
        image: "/sushi_main.jpg",
      },
      {
        id: 204,
        name: {
          ru: "Сашими Тунец",
          en: "Tuna Sashimi",
          uz: "Tunets sashimi",
        },
        price: 65000,
        desc: {
          ru: "Тунец, васаби, имбирь",
          en: "Tuna, wasabi, ginger",
          uz: "Tunets, vasabi, zanjabil",
        },
        image: "/sushi_main.jpg",
      },
    ],
  },
  {
    id: "fusion-snacks",
    title: {
      ru: "Фьюжн / Закуски",
      en: "Fusion / Snacks",
      uz: "Fusion / Gazaklar",
    },
    category: "snacks",
    items: [
      {
        id: 205,
        name: {
          ru: "Креветки темпура",
          en: "Shrimp Tempura",
          uz: "Krevetka tempura",
        },
        price: 50000,
        desc: {
          ru: "Креветки в темпуре, соус спайси",
          en: "Shrimp in tempura, spicy sauce",
          uz: "Tempuradagi krevetkalar, achchiq sous",
        },
        image: "/sushi_main.jpg",
      },
      {
        id: 206,
        name: {
          ru: "Гёдза с курицей",
          en: "Chicken Gyoza",
          uz: "Tovuqli gyoza",
        },
        price: 38000,
        desc: {
          ru: "Японские пельмени с курицей и соусом",
          en: "Japanese dumplings with chicken and sauce",
          uz: "Tovuq va sousli yapon chuchvarasi",
        },
        image: "/sushi_main.jpg",
      },
      {
        id: 207,
        name: {
          ru: "Эдамаме",
          en: "Edamame",
          uz: "Edamame",
        },
        price: 25000,
        desc: {
          ru: "Бобы эдамаме с морской солью",
          en: "Edamame beans with sea salt",
          uz: "Dengiz tuzi bilan edamame loviyalari",
        },
        image: "/sushi_main.jpg",
      },
    ],
  },
];

export const popularItems: MenuItem[] = [
  {
    id: 10,
    name: {
      ru: "Филадельфия",
      en: "Philadelphia",
      uz: "Filadelfiya",
    },
    price: 70000,
    desc: {
      ru: "Огурец, сливочный сыр, лосось, терияки",
      en: "Cucumber, cream cheese, salmon, teriyaki",
      uz: "Bodring, qaymoqli pishloq, losos, teriyaki",
    },
    image: "/philadelphia.jpg",
  },
  {
    id: 13,
    name: {
      ru: "Калифорния",
      en: "California",
      uz: "Kaliforniya",
    },
    price: 60000,
    desc: {
      ru: "Снежный краб, авокадо, масаго",
      en: "Snow crab, avocado, masago",
      uz: "Qor krabi, avokado, masago",
    },
    image: "/california.jpg",
  },
  {
    id: 3,
    name: {
      ru: "Чикен Чиз",
      en: "Chicken Cheese",
      uz: "Chicken Cheese",
    },
    price: 35000,
    desc: {
      ru: "Сливочный сыр, огурец, курица, пармезан, терияки",
      en: "Cream cheese, cucumber, chicken, parmesan, teriyaki",
      uz: "Qaymoqli pishloq, bodring, tovuq, parmesan, teriyaki",
    },
    image: "/chickencheese.jpg",
  },
];
