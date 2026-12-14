export type TourImage = { src: string; alt: string };

export type Tour = {
  key: string;
  tag: string;
  title: string;
  shortDescription: string;
  description: string;
  duration: string;
  price: string;
  includes: string[];
  meetingPoint: string;
  whatToBring: string[];
  freeCancellation: string;
  images: TourImage[];
  mapUrl: string;
};

export const tours: Tour[] = [
  {
    key: "tour1",
    tag: "Walking Tour · Daytime",
    title: "The Retro Routes Experience: Dublin's Vintage Shopping Tour",
    shortDescription: "Discover Dublin's hidden vintage gems with Irish bites and drinks along the way.",
    description: "Dublin's only vintage shopping tour. Discover the city's best vintage gems with tasty treats along the way. A guided shopping tour through Dublin's top handpicked vintage stores, with exclusive discounts and local insights.",
    duration: "3-4 hours",
    price: "From €80 per adult",
    includes: [
      "Irish coffee demo and sweet treat to start",
      "Guided walk through Dublin's top handpicked vintage stores",
      "Exclusive discounts and local insights at every stop",
      "Fresh bakery lunch mid-tour",
      "Complimentary glass of wine or beer with cheese selection to finish",
      "Stories about Dublin's fashion history",
      "Meet passionate local shop owners",
    ],
    meetingPoint: "Meet us beneath the iconic clock at Independent House, once the heartbeat of Irish news, now the perfect spot to start our Retro Routes Experience.",
    whatToBring: ["Comfortable shoes", "Camera", "Water"],
    freeCancellation: "Free cancellation up to 24 hours in advance for a full refund.",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2381.672679335457!2d-6.262506423348216!3d53.349115274516556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e8443871f45%3A0x9a46185a725aa5ad!2sJim%20Larkin%20Statue!5e0!3m2!1sen!2sgr!4v1797283608315!5m2!1sen!2sgr",
    images: [
      { src: "/images/vintage.jpg", alt: "Dublin vintage clothing rails and retro finds" },
      { src: "/images/stories1.jpg", alt: "Inside a moody Dublin vintage boutique" },
      { src: "/images/about.jpg", alt: "Vintage jewellery and antiques display in a Dublin shop" },
    ],
  },
  {
    key: "tour2",
    tag: "Walking Tour · Evening Time · Seasonal",
    title: "An Irish Halloween",
    shortDescription: "Step into the shadows of Dublin and uncover the ancient Celtic origins of Samhain, the true Irish origins of modern day Halloween.",
    description: "Few realise that Halloween began here in Ireland. Uncover the ancient Celtic origins of Samhain, a night when the veil between our world and the spirit world was at its thinnest, and wander through Dublin after dark as centuries of folklore come to life.",
    duration: "3 hours",
    price: "From €80 per adult",
    includes: [
      "Guided evening walk through Dublin's most haunted streets and hidden spots",
      "Irish folklore, banshees, and ghost stories brought to life",
      "The tale of Stingy Jack and the true origins of Halloween",
      "Traditional Silent Supper with freshly baked barmbrack and seasonal treats",
      "Complimentary glass of wine or beer to finish",
      "Meet a passionate local guide who keeps Dublin's oldest tales alive",
    ],
    meetingPoint: "Meet us beneath the iconic clock at Independent House, once the heartbeat of Irish news, now the perfect spot to start our Retro Routes Experience.",
    whatToBring: ["Comfortable shoes", "Camera", "Water"],
    freeCancellation: "Free cancellation up to 24 hours in advance for a full refund.",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2381.672679335457!2d-6.262506423348216!3d53.349115274516556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e8443871f45%3A0x9a46185a725aa5ad!2sJim%20Larkin%20Statue!5e0!3m2!1sen!2sgr!4v1797283608315!5m2!1sen!2sgr",
    images: [
      { src: "/images/halloween1.jpg", alt: "An Irish Halloween tour in Dublin" },
      { src: "/images/halloween2.jpg", alt: "Dublin haunted streets at night" },
      { src: "/images/halloween3.jpg", alt: "Irish Halloween folklore and history" },
    ],
  },
  {
    key: "tour3",
    tag: "Walking Tour · Evening Time · Seasonal",
    title: "Dublin's Winter Walks",
    shortDescription: "Experience Dublin at its most magical as the city sparkles with Christmas lights and discover the Irish tradition and festive story with a true local guide.",
    description: "Experience Dublin at its most magical as the city sparkles with festive lights. A guided evening walk through Irish Christmas traditions and stories, concluding with cheese, wine and a mince pie.",
    duration: "3 hours",
    price: "From €80 per adult",
    includes: [
      "Guided evening walk through Dublin's festive Christmas lights and landmarks",
      "Irish Christmas traditions and stories from a passionate local guide",
      "The magic of Moore Street market and historic illuminated buildings",
      "Cosy cheese and wine reception with a traditional Irish mince pie to finish",
      "Family-friendly experience for all ages",
    ],
    meetingPoint: "Meet us at the Spire of Dublin on O'Connell Street, Ireland's most iconic landmark and the perfect starting point for our festive winter walk.",
    whatToBring: ["Comfortable shoes", "Camera", "Water"],
    freeCancellation: "Free cancellation up to 24 hours in advance for a full refund.",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2381.672679335457!2d-6.262506423348216!3d53.349115274516556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e8443871f45%3A0x9a46185a725aa5ad!2sJim%20Larkin%20Statue!5e0!3m2!1sen!2sgr!4v1797283608315!5m2!1sen!2sgr",
    images: [
      { src: "/images/christmas1.jpg", alt: "Dublin Christmas lights and festive streets" },
      { src: "/images/christmas2.jpg", alt: "Dublin Winter Walks festive experience" },
      { src: "/images/christmas3.jpg", alt: "Irish Christmas traditions in Dublin" },
    ],
  },
    {
    key: "tour4",
    tag: "Walking Tour · Daytime",
    title: "Retro Royale Irish Artisan Crafts Shopping Tour",
    shortDescription: "Coming soon.",
    description: "Retro Royale takes everything you love about The Retro Routes Experience and adds a carefully curated selection of Dublin's independent Irish craft and artisan businesses.Discover beautifully made jewelry, ceramics, design, fashion and other Irish-made treasures while meeting the people and stories behind the work.It's a more intimate, elevated way to experience Dublin's creative side — with time to browse, discover and find something genuinely special to take home.And, as with every Retro Routes experience, we finish with a relaxed cheese and wine reception.",
    duration: "3-4 hours",
    price: "From €100 per adult",
    includes: [
      "Coffee and/or Tea",
      "Alcoholic Beverages",
      "Lunch",
      "Snacks",
    ],
    meetingPoint: "Meet us beneath the iconic clock at Independent House, once the heartbeat of Irish news, now the perfect spot to start our Retro Routes Experience.",
    whatToBring: ["Comfortable shoes", "Camera", "Water"],
    freeCancellation: "Free cancellation up to 24 hours in advance for a full refund.",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2381.672679335457!2d-6.262506423348216!3d53.349115274516556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e8443871f45%3A0x9a46185a725aa5ad!2sJim%20Larkin%20Statue!5e0!3m2!1sen!2sgr!4v1797283608315!5m2!1sen!2sgr",
    images: [
      { src: "/images/retro_royal_1.jpg", alt: "Retro Royal Tour" },
      { src: "/images/retro_royal_2.jpg", alt: "Retro Royal Tour" },
      { src: "/images/retro_royal_3.jpg", alt: "Retro Royal Tour" },
    ],
  },
    {
    key: "tour5",
    tag: "Walking Tour · Daytime",
    title: "Birthday Encore Experience",
    shortDescription: "Drink, eat, sing and shop!",
    description: "Celebrate your birthday in Dublin with an experience that's anything but ordinary!The Birthday Encore is a private four-hour experience combining vintage shopping, Irish hospitality, food and karaoke.Meet beneath The Spire before enjoying an award-winning Irish coffee experience at Vice Coffee.*Minimum booking of 4 people*Explore five handpicked vintage boutiques and enjoy exclusive shopping discounts.Next, choose your preferred drinks stop: a traditional Irish pub, wine bar, cocktail bar or gin tasting. Tell us what you fancy and we'll arrange it!Enjoy a half-portion meal at the legendary Old Storehouse in Temple Bar before finishing at Wigwam in your own private karaoke room. Food and drinks can be ordered directly to your room.Perfect for milestone birthdays, surprise celebrations and unforgettable days with friends.**You choose the vibe. We'll take care of the experience!**",
    duration: "4-5 hours",
    price: "From €185 per adult",
    includes: [],
    meetingPoint: "Meet us beneath the iconic clock at Independent House, once the heartbeat of Irish news, now the perfect spot to start our Retro Routes Experience.",
    whatToBring: ["Comfortable shoes", "Camera", "Water"],
    freeCancellation: "Free cancellation up to 24 hours in advance for a full refund.",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2381.672679335457!2d-6.262506423348216!3d53.349115274516556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e8443871f45%3A0x9a46185a725aa5ad!2sJim%20Larkin%20Statue!5e0!3m2!1sen!2sgr!4v1797283608315!5m2!1sen!2sgr",
    images: [
      { src: "/images/birthday_1.jpg", alt: "Antique Tour" },
      { src: "/images/birthday_2.jpg", alt: "Antique Tour" },
      { src: "/images/birthday_3.jpg", alt: "Antique Tour" },
    ],
  },
  {
    key: "tour6 · Daytime",
    tag: "Walking Tour",
    title: "Antique Tour",
    shortDescription: "Coming soon.",
    description: "Details coming soon.",
    duration: "TBC",
    price: "TBC",
    includes: [],
    meetingPoint: "TBC",
    whatToBring: [],
    freeCancellation: "",
    mapUrl: "",
    images: [
      { src: "/images/vintage.jpg", alt: "Tour Name" },
    ],
  },
];