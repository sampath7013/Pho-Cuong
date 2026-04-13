// Mock data for Pho Cuong Restaurant

export const restaurantInfo = {
  name: "Pho Cuong",
  tagline: "Vietnamese Noodle Soup",
  phone: "+1 316-260-8218",
  address: {
    street: "6605 E 37th St N Ste 100",
    city: "Wichita",
    state: "KS",
    zip: "67220",
    full: "6605 E 37th St N Ste 100, Wichita, KS 67220"
  },
  hours: {
    monday: "Closed",
    tuesday: "9:00 AM - 8:00 PM",
    wednesday: "9:00 AM - 8:00 PM",
    thursday: "9:00 AM - 8:00 PM",
    friday: "9:00 AM - 8:00 PM",
    saturday: "9:00 AM - 8:00 PM",
    sunday: "9:00 AM - 3:00 PM"
  },
  rating: 4.3,
  totalReviews: 445
};

export const menuCategories = [
  {
    id: 1,
    name: "Phở - Vietnamese Noodle Soup",
    description: "Traditional Vietnamese soup with rice noodles, aromatic broth, and fresh herbs",
    items: [
      {
        id: "P1",
        name: "Phở Gà (Chicken Pho)",
        description: "Delicate, clear broth with tender chicken and fresh rice noodles",
        price: 11.50,
        image: "https://images.unsplash.com/photo-1730900979914-7e34981744b0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxzdGVhbWluZyUyMHBobyUyMGJvd2x8ZW58MHx8fHwxNzc2MDQwNjc4fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "P2",
        name: "Phở Tái (Rare Beef Pho)",
        description: "Eye of round steak and rice noodles in rich beef broth",
        price: 11.50,
        image: "https://images.unsplash.com/photo-1766050586763-723571af4dde"
      },
      {
        id: "P3",
        name: "Phở Tái Nạm (Beef Pho Combo)",
        description: "Eye of round steak and brisket",
        price: 11.50,
        image: "https://images.unsplash.com/photo-1701480253822-1842236c9a97"
      },
      {
        id: "P4",
        name: "Phở Bò Viên (Meatball Pho)",
        description: "Vietnamese beef meatballs in savory broth",
        price: 11.50,
        image: "https://images.pexels.com/photos/29305882/pexels-photo-29305882.jpeg"
      },
      {
        id: "P5",
        name: "Phở Đặc Biệt (House Special Pho)",
        description: "Combination of all beef cuts with meatballs",
        price: 12.50,
        image: "https://images.unsplash.com/photo-1631709497146-a239ef373cf1"
      }
    ]
  },
  {
    id: 2,
    name: "Bò Kho - Beef Stew Soup",
    description: "Rich, aromatic, slow-cooked Vietnamese beef stew",
    items: [
      {
        id: "BK1",
        name: "Bò Kho with Rice Noodles",
        description: "Traditional beef stew with tender chunks of beef and aromatic spices",
        price: 12.50,
        featured: true
      },
      {
        id: "BK2",
        name: "Bò Kho with French Bread",
        description: "Hearty beef stew served with crispy French baguette",
        price: 12.50,
        featured: true
      }
    ]
  },
  {
    id: 3,
    name: "Cơm Chiên - Fried Rice",
    description: "Wok-tossed rice with fresh ingredients",
    items: [
      {
        id: "FR1",
        name: "Crab Meat & Shrimp Fried Rice",
        description: "Premium fried rice with succulent crab and shrimp",
        price: 13.25,
        featured: true
      },
      {
        id: "FR2",
        name: "Salted Fish Fried Rice",
        description: "Traditional Vietnamese fried rice with salted fish",
        price: 12.25
      },
      {
        id: "FR3",
        name: "Chicken Fried Rice",
        description: "Classic fried rice with tender chicken",
        price: 11.50
      },
      {
        id: "FR4",
        name: "Pork Fried Rice",
        description: "Savory fried rice with seasoned pork",
        price: 11.50
      }
    ]
  },
  {
    id: 4,
    name: "Appetizers",
    description: "Perfect starters to begin your Vietnamese culinary journey",
    items: [
      {
        id: "A1",
        name: "Egg Rolls (2 pieces)",
        description: "Perfectly crispy Vietnamese egg rolls",
        price: 3.50
      },
      {
        id: "A2",
        name: "Crab Rangoon (6 pieces)",
        description: "Crispy wontons filled with cream cheese and crab",
        price: 6.50
      },
      {
        id: "A3",
        name: "Spring Rolls (2 pieces)",
        description: "Fresh spring rolls with shrimp and vegetables",
        price: 4.50
      }
    ]
  },
  {
    id: 5,
    name: "Beverages",
    description: "Authentic Vietnamese drinks and fresh smoothies",
    items: [
      {
        id: "D1",
        name: "Cà Phê Sữa Đá",
        description: "Vietnamese Iced Coffee with Condensed Milk",
        price: 4.75
      },
      {
        id: "D2",
        name: "Cà Phê Đen Đá",
        description: "Vietnamese Iced Black Coffee",
        price: 4.50
      },
      {
        id: "D3",
        name: "Trà Đá",
        description: "Fresh Iced Tea",
        price: 2.50
      },
      {
        id: "D4",
        name: "Durian Smoothie",
        description: "Fresh durian fruit smoothie",
        price: 5.50
      },
      {
        id: "D5",
        name: "Jackfruit Smoothie",
        description: "Fresh jackfruit smoothie",
        price: 5.50
      },
      {
        id: "D6",
        name: "Soursop Smoothie",
        description: "Fresh soursop fruit smoothie",
        price: 5.50
      }
    ]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Britt H.",
    rating: 5,
    date: "11 months ago",
    text: "I have tried all of the recommended Vietnamese restaurants in Wichita and can say that Pho Cuong is THE BEST for pho (I haven't yet tried anything else on the menu in my four years living here because it's so good). The egg rolls are perfect, too. Service is super fast & friendly, although they are busy there's never a wait, and the tables are always clean. We travel all the way across town just to go here. Highly, highly recommended.",
    avatar: "B"
  },
  {
    id: 2,
    name: "Darcy D.",
    rating: 5,
    date: "4 months ago",
    text: "I always have a great experience every time I visit! Wonderful customer service and the absolute best pho and crab rangoon that I've had, no where else compares!",
    avatar: "D"
  },
  {
    id: 3,
    name: "Sarah M.",
    rating: 5,
    date: "6 months ago",
    text: "Authentic Vietnamese flavors that remind me of my travels to Vietnam. The broth is rich and flavorful, and the ingredients are always fresh. This is my go-to spot!",
    avatar: "S"
  },
  {
    id: 4,
    name: "Michael T.",
    rating: 5,
    date: "2 months ago",
    text: "Best pho in Wichita, hands down! The beef stew soup is incredible too. Fast service, clean restaurant, and amazing food. What more could you ask for?",
    avatar: "M"
  }
];

export const galleryImages = [
  {
    id: 1,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/94a0m0xc_image.png",
    alt: "Pho Cuong Logo",
    caption: "Authentic Vietnamese Experience"
  },
  {
    id: 2,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/sig2hzjt_image.png",
    alt: "Pho Cuong Restaurant Exterior",
    caption: "Welcome to Pho Cuong"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1730900807088-8b5b4fcbd482?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxzdGVhbWluZyUyMHBobyUyMGJvd2x8ZW58MHx8fHwxNzc2MDQwNjc4fDA&ixlib=rb-4.1.0&q=85",
    alt: "Steaming Pho Bowl",
    caption: "Fresh & Hot Pho"
  },
  {
    id: 4,
    url: "https://customer-assets.emergentagent.com/job_c7d9d114-0b16-4b2c-99d1-8dbc87cdbe85/artifacts/neepb2qd_image.png",
    alt: "Menu - Beef Stew & Fried Rice",
    caption: "Signature Dishes"
  },
  {
    id: 5,
    url: "https://customer-assets.emergentagent.com/job_c7d9d114-0b16-4b2c-99d1-8dbc87cdbe85/artifacts/9r36qcrd_image.png",
    alt: "Vietnamese Coffee & Smoothies",
    caption: "Authentic Beverages"
  },
  {
    id: 6,
    url: "https://customer-assets.emergentagent.com/job_c7d9d114-0b16-4b2c-99d1-8dbc87cdbe85/artifacts/ukc4d5lm_image.png",
    alt: "Specialty Fried Rice",
    caption: "Wok-Tossed Perfection"
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1596663651065-2610b2bee786?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGhlcmJzfGVufDB8fHx8MTc3NjA0MDY4MXww&ixlib=rb-4.1.0&q=85",
    alt: "Fresh Herbs",
    caption: "Fresh Ingredients Daily"
  },
  {
    id: 8,
    url: "https://customer-assets.emergentagent.com/job_c7d9d114-0b16-4b2c-99d1-8dbc87cdbe85/artifacts/q0g98q9i_image.png",
    alt: "Vermicelli Menu",
    caption: "Traditional Vermicelli Bowls"
  }
];

export const features = [
  {
    id: 1,
    title: "The Secret is the Broth",
    description: "Experts with years of experience using traditional slow-simmer methods to create rich, authentic flavors.",
    icon: "chef-hat"
  },
  {
    id: 2,
    title: "Fast & Fresh",
    description: "Busy atmosphere, yet never a wait. Professional, friendly service every time with the freshest ingredients.",
    icon: "clock"
  },
  {
    id: 3,
    title: "The Wichita Favorite",
    description: "Rated 4.3 stars with 445+ reviews. The 'travel-across-town' destination for authentic Vietnamese cuisine.",
    icon: "star"
  }
];
