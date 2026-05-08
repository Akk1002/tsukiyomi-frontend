export const categories = [
  {
    id: "rolls",
    title: "Роллы",
    time: "10.00 A.M - 2.00 A.M",
  },
  {
    id: "hot",
    title: "Горячие блюда",
    time: "10.00 A.M - 2.00 A.M",
  },
  {
    id: "snacks",
    title: "Закуски",
    time: "10.00 A.M - 2.00 A.M",
  },
];

export const menuSections = [
  {
    id: "baked-rolls",
    title: "Запеченные Роллы",
    category: "rolls",
    items: [
      {
        id: 1,
        name: "Чикен Чили",
        price: 35000,
        desc: "Сливочный сыр. Айсберг. Огурец. Курица. Сладкий чили",
        image: "/chickenchili.avif",
      },
      {
        id: 2,
        name: "Запеченный Ролл",
        price: 38000,
        desc: "Сливочный сыр. Айсберг. Огурец. Яблоко. Курица. Терияки",
        image: "/bakedroll.avif",
      },
      {
        id: 3,
        name: "Чикен Чиз",
        price: 35000,
        desc: "Сливочный сыр. Огурец. Курица. Пармезан. Терияки",
        image: "/chickencheese.avif",
      },
      {
        id: 4,
        name: "Салмон",
        price: 60000,
        desc: "Сливочный сыр. Айсберг. Огурец. Масаго. Лосось. Зеленый лук",
        image: "/salmon.avif",
      },
      {
        id: 5,
        name: "Салмон Чиз",
        price: 60000,
        desc: "Сливочный сыр. Авокадо. Салат Ромен. Кранч. Лосось. Гауда",
        image: "/salmoncheese.avif",
      },
      {
        id: 6,
        name: "Опаленный Угорь",
        price: 55000,
        desc: "Огурец. Айсберг. Кунжут. Угорь. Спайси соус. Унаги",
        image: "/eel.avif",
      },
    ],
  },

  {
    id: "fried-rolls",
    title: "Жареные Роллы",
    category: "rolls",
    items: [
      {
        id: 7,
        name: "Темпура",
        price: 40000,
        desc: "Огурец. Сливочный сыр. Курица. Унаги. Кляр. Кунжут",
        image: "/tempura.avif",
      },
      {
        id: 8,
        name: "Темпура Чили",
        price: 40000,
        desc: "Огурец. Сливочный сыр. Курица. Чили майо. Кунжут. Кляр",
        image: "/tempurachili.avif",
      },
      {
        id: 9,
        name: "Темпура Фиш",
        price: 70000,
        desc: "Огурец. Сливочный сыр. Лосось. Угорь. Унаги. Кунжут",
        image: "/tempurafish.avif",
      },
    ],
  },

  {
    id: "classic-rolls",
    title: "Роллы",
    category: "rolls",
    items: [
      {
        id: 10,
        name: "Филадельфия",
        price: 70000,
        desc: "Огурец. Сливочный сыр. Лосось. Терияки",
        image: "/philadelphia.avif",
      },
      {
        id: 11,
        name: "Филадельфия с Угрем",
        price: 70000,
        desc: "Сливочный сыр. Угорь. Унаги чиз. Кунжут",
        image: "/philadelphiaeel.avif",
      },
      {
        id: 12,
        name: "Филадельфия Опаленная",
        price: 75000,
        desc: "Сливочный сыр. Огурец. Авокадо. Лосось. Плавленный сыр",
        image: "/philadelphiagrill.avif",
      },
      {
        id: 13,
        name: "Калифорния",
        price: 60000,
        desc: "Снежный краб. Авокадо. Масаго",
        image: "/california.avif",
      },
      {
        id: 14,
        name: "Спайси Курица",
        price: 37000,
        desc: "Курица. Спайси соус. Кунжут. Шрирача",
        image: "/spicychicken.avif",
      },
      {
        id: 15,
        name: "Криспи",
        price: 37000,
        desc: "Сливочный сыр. Курица. Айсберг. Огурец. Кунжут",
        image: "/crispy.avif",
      },
    ],
  },

  {
    id: "onigiri",
    title: "Онигири",
    category: "rolls",
    items: [
      {
        id: 16,
        name: "Онигири с Курицей",
        price: 12000,
        desc: "",
        image: "/onigirichicken.avif",
      },
      {
        id: 17,
        name: "Онигири с Лососем",
        price: 25000,
        desc: "",
        image: "/onigirisalmon.avif",
      },
      {
        id: 18,
        name: "Онигири с Угрем",
        price: 20000,
        desc: "",
        image: "/onigirieel.avif",
      },
    ],
  },

  // ГОРЯЧИЕ БЛЮДА
  {
    id: "soups",
    title: "Супы",
    category: "hot",
    items: [
      {
        id: 11,
        name: "Мисо суп",
        price: 22000,
        desc: "Мисо паста, тофу, водоросли вакаме, зеленый лук",
        image: "/sushi_main.jpg",
      },
      {
        id: 12,
        name: "Рамен с курицей",
        price: 48000,
        desc: "Лапша, курица, яйцо, овощи, бульон",
        image: "/sushi_main.jpg",
      },
    ],
  },
  {
    id: "wok",
    title: "Вок / Лапша",
    category: "hot",
    items: [
      {
        id: 13,
        name: "Удон с курицей",
        price: 45000,
        desc: "Лапша удон, курица, овощи, соус терияки",
        image: "/sushi_main.jpg",
      },
      {
        id: 14,
        name: "Соба с говядиной",
        price: 55000,
        desc: "Гречневая лапша, говядина, овощи, кунжут",
        image: "/sushi_main.jpg",
      },
    ],
  },
  {
    id: "rice",
    title: "Рис",
    category: "hot",
    items: [
      {
        id: 15,
        name: "Жареный рис с креветками",
        price: 50000,
        desc: "Рис, креветки, яйцо, овощи, соевый соус",
        image: "/sushi_main.jpg",
      },
      {
        id: 16,
        name: "Рис с курицей терияки",
        price: 42000,
        desc: "Рис, курица, соус терияки, кунжут",
        image: "/sushi_main.jpg",
      },
    ],
  },

  // ЗАКУСКИ
  {
    id: "salads",
    title: "Салаты",
    category: "snacks",
    items: [
      {
        id: 17,
        name: "Салат Чука",
        price: 28000,
        desc: "Водоросли чука, ореховый соус, кунжут",
        image: "/sushi_main.jpg",
      },
      {
        id: 18,
        name: "Салат с лососем",
        price: 45000,
        desc: "Лосось, айсберг, авокадо, огурец",
        image: "/sushi_main.jpg",
      },
    ],
  },
  {
    id: "sashimi",
    title: "Сашими",
    category: "rolls",
    items: [
      {
        id: 19,
        name: "Сашими Лосось",
        price: 60000,
        desc: "Свежий лосось, васаби, имбирь",
        image: "/sushi_main.jpg",
      },
      {
        id: 20,
        name: "Сашими Тунец",
        price: 65000,
        desc: "Тунец, васаби, имбирь",
        image: "/sushi_main.jpg",
      },
    ],
  },
  {
    id: "fusion-snacks",
    title: "Фьюжн / Закуски",
    category: "snacks",
    items: [
      {
        id: 21,
        name: "Креветки темпура",
        price: 50000,
        desc: "Креветки в темпуре, соус спайси",
        image: "/sushi_main.jpg",
      },
      {
        id: 22,
        name: "Гёдза с курицей",
        price: 38000,
        desc: "Японские пельмени с курицей и соусом",
        image: "/sushi_main.jpg",
      },
      {
        id: 23,
        name: "Эдамаме",
        price: 25000,
        desc: "Бобы эдамаме с морской солью",
        image: "/sushi_main.jpg",
      },
    ],
  },
];

export const popularItems = [
  {
    id: 1,
    name: "Филадельфия",
    price: 70000,
    desc: "Огурец, Сливочный сыр. Лосось. Терияки",
    image: "/philadelphia.avif",
  },
  {
    id: 2,
    name: "Калифорния",
    price: 60000,
    desc: "Снежный Краб, Авокадо, Масаго",
    image: "/california.avif",
  },
  {
    id: 3,
    name: "Чикен Чиз",
    price: 35000,
    desc: "Сливочный сыр. Огурец. Курица. Пармезан. Терияки",
    image: "/chickencheese.avif",
  },
];