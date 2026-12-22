/* ============================================================
   CHICHE SHOP SETTINGS
   Edit this file to change prices, sizes, pieces, shipping
   and payment. You do not need to touch the other files.
   The server has its own copy of prices, sizes, colours, delivery
   fees and dates in backend/src/catalog.js. Change both, then run
   npm run check in the backend folder.
   ============================================================ */

window.CHICHE = {

  /* Address of the Chiche shop server, which talks to Monnify
     (Moniepoint's online payments) and checks every payment.
     Looks like https://chiche-shop.yourname.workers.dev
     Leave it empty and checkout shows a "payments open soon" note. */
  apiBase: "",

  /* How checkout works.
     "instagram"  the order is copied and our Instagram DMs open, so the
                  buyer pastes it there. No online payment.
     "monnify"    online payment through the shop server (needs apiBase). */
  checkout: "instagram",
  instagram: "chiche.ng",

  currency: "NGN",

  /* Pre order window. Dates are Lagos time, written YYYY-MM-DD.
     Before it opens the buttons say when it opens.
     After it closes the buttons say pre orders are closed. */
  preorderOpens: "2026-12-20",
  preorderCloses: "2027-01-01",

  /* When orders start shipping. Shown on the site and on the receipt. */
  shipsFrom: "10 January 2027",

  /* Delivery from Abuja. The buyer picks their state at checkout and
     pays the fee for that state's zone. Fees are in naira.
     PLACEHOLDER FEES. Replace them with your courier's quotes
     for one parcel (about 1 kg) from Abuja to each zone. */
  shipping: [
    { id: "pickup",  label: "Pick up in Abuja",     fee: 0,    states: [] },
    { id: "fct",     label: "Abuja",                fee: 2500, states: ["FCT Abuja"] },
    { id: "jos",     label: "Jos",                  fee: 4500, states: ["Plateau"] },
    { id: "lagos",   label: "Lagos",                fee: 6000, states: ["Lagos"] },
    { id: "ph",      label: "Port Harcourt",        fee: 6000, states: ["Rivers"] },
    { id: "other",   label: "Other states",         fee: 7000,
      states: ["Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
        "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo",
        "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Nasarawa",
        "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Sokoto", "Taraba", "Yobe",
        "Zamfara"] }
  ],

  /* The pieces. Prices are in naira.
     film      the made up Nollywood title on the tape box
     rating    the sticker in the corner (G, PG, 12, 15, 18)
     images    first image is the cover, the rest show in the gallery
     cover     optional. Several images shown together on the cover
     flip      optional. Front and back images. Tapping the cover flips it
     colours   optional. Each colour can point to its own image.  */
  products: [
    {
      id: "ladi-kwali-raglan",
      name: "Ladi Kwali Raglan",
      film: "Ladi Kwali Raglan",
      part: "1",
      rating: "PG",
      price: 40000,
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      images: ["assets/cast/IMG_9490.webp"],
      genre: "True story",
      blurb: "Cream body, black raglan sleeves and a green collar. The front carries a portrait of the potter Ladi Kwali at work, printed like an old photo from the family album. Chiche star on the hip."
    },
    {
      id: "ankara-mesh-set",
      name: "Ankara Mesh Top and Capri Set",
      film: "Ankara Mesh Top and Capri Set",
      part: "2",
      rating: "15",
      price: 60000,
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      images: ["assets/cast/IMG_9494.webp", "assets/cast/IMG_9498.webp", "assets/cast/IMG_9493-front.webp"],
      cover: ["assets/cast/IMG_9494.webp", "assets/cast/IMG_9493-front.webp"],
      colours: [
        { name: "Purple", image: "assets/cast/IMG_9494.webp" },
        { name: "Black",  image: "assets/cast/IMG_9498.webp" }
      ],
      genre: "Romance",
      blurb: "Two pieces in a sheer floral mesh print. A fitted V neck top with long sleeves in purple or black, and high waist capri leggings to match. Sold together as a set."
    },
    {
      id: "eyo-sweatshorts",
      name: "Eyo Sweatshorts",
      film: "Eyo Sweatshorts",
      part: "1",
      rating: "12",
      price: 40000,
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      images: ["assets/cast/IMG_9495.webp", "assets/cast/IMG_9496.webp"],
      flip: ["assets/cast/IMG_9495.webp", "assets/cast/IMG_9496.webp"],
      genre: "Festival drama",
      blurb: "Light grey fleece shorts with raw hems. CHICHE varsity letters down the leg, the star crest on the front and Eyo figures embroidered on the back pocket."
    },
    {
      id: "star-braid-bandana",
      name: "Kambi Bandana",
      film: "Kambi Bandana",
      part: "1",
      rating: "G",
      price: 15000,
      sizes: ["One size"],
      images: ["assets/cast/IMG_9497.webp"],
      genre: "Action",
      blurb: "A black square bandana featuring the signature Chiche star encircled by a barbed-wire ring, surrounded by intricate braided hairstyles and celestial motifs."
    },
    {
      id: "triple-eyes-beanie",
      name: "Anya Beanie",
      film: "Anya Beanie",
      part: "3",
      rating: "18",
      price: 20000,
      sizes: ["One size"],
      images: ["assets/cast/IMG_9499.webp"],
      genre: "Suspense",
      blurb: "Knit beanie printed with three pairs of eyes, stacked like a film poster. Red Chiche script on the cuff."
    }
  ]
};
