// Comprehensive menu data for Pho Cuong Restaurant with complete images

export const restaurantInfo = {
  name: "Pho Cuong",
  tagline: "Vietnamese Noodle Soup",
  phone: "(316) 260-8218",
  address: {
    street: "6605 E. 37th North, STE 100",
    city: "Wichita",
    state: "Kansas",
    zip: "67226",
    full: "6605 E. 37th North, STE 100, Wichita, Kansas 67226"
  },
  hours: {
    monday: "Closed",
    tuesday: "9:30 AM - 8:00 PM",
    wednesday: "9:30 AM - 8:00 PM",
    thursday: "9:30 AM - 8:00 PM",
    friday: "9:30 AM - 8:00 PM",
    saturday: "9:30 AM - 8:00 PM",
    sunday: "9:30 AM - 3:00 PM"
  },
  rating: 4.3,
  totalReviews: 445
};

export const menuCategories = [
  {
    id: 1,
    name: "Khai Vị - Appetizers",
    description: "Perfect starters to begin your Vietnamese culinary journey",
    items: [
      {
        id: "A1",
        name: "Chả Giò (2)",
        vietnameseName: "Cha Gio",
        description: "Crispy fried egg rolls (2)",
        price: 5.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/yuogmpgh_image.png"
      },
      {
        id: "A2",
        name: "Gỏi Cuốn (2)",
        vietnameseName: "Goi Cuon",
        description: "Fresh spring rolls (2)",
        price: 5.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/nl9l6hgi_image.png"
      },
      {
        id: "A3",
        name: "Hoành Thánh Cua (4)",
        vietnameseName: "Hoanh Thanh Cua",
        description: "Crab wontons (4)",
        price: 4.75,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/12vceaap_image.png"
      },
      {
        id: "A6",
        name: "Bánh Mì Thịt Nướng",
        vietnameseName: "Banh Mi Thit Nuong",
        description: "Charbroiled pork sandwich",
        price: 3.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/r7n0zaq5_image.png"
      },
      {
        id: "A7",
        name: "Bánh Mì Thịt Nguội",
        vietnameseName: "Banh Mi Thit Nguoi",
        description: "Classic Vietnamese sandwich",
        price: 5.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/5rps5sg1_image.png"
      }
    ]
  },
  {
    id: 2,
    name: "Phở Bò - Beef Noodle Soup",
    description: "Traditional Vietnamese soup with rice noodles, aromatic beef broth, and fresh herbs",
    items: [
      {
        id: "P1",
        name: "Phở Cường Đặc Biệt",
        vietnameseName: "Pho Cuong Dac Biet",
        description: "Combination beef noodle soup with rare steak, well done flank, brisket, soft tendon and tripe",
        prices: { small: 10.95, medium: 12.45, large: 13.95 },
        featured: true,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/ofcbdbnw_image.png"
      },
      {
        id: "P2",
        name: "Phở Tái",
        vietnameseName: "Pho Tai",
        description: "Noodle soup with rare steak",
        prices: { small: 10.95, medium: 12.45, large: 13.95 },
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/u31rremz_image.png"
      },
      {
        id: "P3",
        name: "Phở Tái Gân",
        vietnameseName: "Pho Tai Gan",
        description: "Noodle soup with rare steak, well done flank, soft tendon",
        prices: { small: 10.95, medium: 12.45, large: 13.95 },
        image: "https://images.unsplash.com/photo-1741177330414-af2c3e7661fa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHw0fHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "P4",
        name: "Phở Tái Nạm Gầu",
        vietnameseName: "Pho Tai Nam Gau",
        description: "Noodle soup with rare steak, well done flank, brisket",
        prices: { small: 10.95, medium: 12.45, large: 13.95 },
        image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwyfHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "P5",
        name: "Phở Tái Gầu Gầu",
        vietnameseName: "Pho Tai Gau Gau",
        description: "Noodle soup with rare steak, well done brisket",
        prices: { small: 10.95, medium: 12.45, large: 13.95 },
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/4d1svaba_image.png"
      },
      {
        id: "P6",
        name: "Phở Tái Bò Viên",
        vietnameseName: "Pho Tai Bo Vien",
        description: "Noodle soup with rare steak, beef meatballs",
        prices: { small: 10.95, medium: 12.45, large: 13.95 },
        image: "https://images.unsplash.com/photo-1730900979914-7e34981744b0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "P7",
        name: "Phở Tái Vè Bò Viên",
        vietnameseName: "Pho Tai Va Bo Vien",
        description: "Noodle soup with rare steak, well done flank, beef meatballs",
        prices: { small: 10.95, medium: 12.45, large: 13.95 },
        image: "https://images.unsplash.com/photo-1741177330414-af2c3e7661fa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHw0fHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "P8",
        name: "Phở Tái Nạm Gầu Bò Viên",
        vietnameseName: "Pho Tai Nam Gau Bo Vien",
        description: "Noodle soup with rare steak, well done flank, brisket, beef meatballs",
        prices: { small: 10.95, medium: 12.45, large: 13.95 },
        image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwyfHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "P9",
        name: "Phở Tái Gầu Gầu Bò Viên",
        vietnameseName: "Pho Tai Gau Gau Bo Vien",
        description: "Noodle soup with rare steak, well done brisket, beef meatballs",
        prices: { small: 10.95, medium: 12.45, large: 13.95 },
        image: "https://images.unsplash.com/photo-1697652974652-fe755a11cc93?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwzfHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "P10",
        name: "Phở Gà",
        vietnameseName: "Pho Ga",
        description: "Chicken noodle soup served with fresh bean sprout, basil, lime, cilantro, red onion, green onion and jalapeño",
        prices: { medium: 12.85, large: 13.85 },
        featured: true,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/y8lubmor_image.png"
      }
    ]
  },
  {
    id: 3,
    name: "Bún - Vermicelli",
    description: "Rice vermicelli noodles with fresh vegetables and herbs",
    items: [
      {
        id: "B19",
        name: "Bún Thịt Nướng",
        vietnameseName: "Bun Thit Nuong",
        description: "Vermicelli w/ charbroiled sliced pork",
        price: 11.65,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/gxlb8bzk_image.png"
      },
      {
        id: "B21",
        name: "Bún Thịt Nướng Chả Giò",
        vietnameseName: "Bun Thit Nuong Cha Gio",
        description: "Vermicelli w/ charbroiled sliced pork & egg roll",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1701480254009-53c2bf8a82ee?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwzfHx2aWV0bmFtZXNlJTIwdmVybWljZWxsaSUyMGJ1biUyMGdyaWxsZWQlMjBwb3JrfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "B23",
        name: "Bún Bò Nướng Sả",
        vietnameseName: "Bun Bo Nuong Sa",
        description: "Vermicelli w/ shredded pork & egg rolls",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1677354469663-dc918927fd93?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwyfHx2aWV0bmFtZXNlJTIwdmVybWljZWxsaSUyMGJ1biUyMGdyaWxsZWQlMjBwb3JrfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "B25",
        name: "Bún Gà Nướng",
        vietnameseName: "Bun Ga Nuong",
        description: "Vermicelli w/ charbroiled chicken",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1766050587783-1c90751275dd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHw0fHx2aWV0bmFtZXNlJTIwdmVybWljZWxsaSUyMGJ1biUyMGdyaWxsZWQlMjBwb3JrfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "B26",
        name: "Bún Gà Nướng Chả Giò",
        vietnameseName: "Bun Ga Nuong Cha Gio",
        description: "Vermicelli w/ charbroiled chicken & egg roll",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1766050587783-1c90751275dd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHw0fHx2aWV0bmFtZXNlJTIwdmVybWljZWxsaSUyMGJ1biUyMGdyaWxsZWQlMjBwb3JrfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "B27",
        name: "Bún Tôm Nướng",
        vietnameseName: "Bun Tom Nuong",
        description: "Vermicelli w/ charbroiled shrimp",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1557985776-fcacad9e6967?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwdmVybWljZWxsaSUyMGJ1biUyMGdyaWxsZWQlMjBwb3JrfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "B28",
        name: "Bún Tôm Nướng Chả Giò",
        vietnameseName: "Bun Tom Nuong Cha Gio",
        description: "Vermicelli w/ charbroiled shrimp & egg roll",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1701480254009-53c2bf8a82ee?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwzfHx2aWV0bmFtZXNlJTIwdmVybWljZWxsaSUyMGJ1biUyMGdyaWxsZWQlMjBwb3JrfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "B29",
        name: "Bún Combo",
        vietnameseName: "Bun Combo",
        description: "Vermicelli w/ charbroiled shrimp, sliced pork & egg roll",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1677354469663-dc918927fd93?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwyfHx2aWV0bmFtZXNlJTIwdmVybWljZWxsaSUyMGJ1biUyMGdyaWxsZWQlMjBwb3JrfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "B30",
        name: "Bún Bò Tái (Đà Nẵng Style)",
        vietnameseName: "Bun Bo Tai (Da Nang Style)",
        description: "Vermicelli noodle soup w/ well done brisket, eye round steak, pork leg and pork cake blood",
        price: 13.25,
        image: "https://images.unsplash.com/photo-1766050587783-1c90751275dd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHw0fHx2aWV0bmFtZXNlJTIwdmVybWljZWxsaSUyMGJ1biUyMGdyaWxsZWQlMjBwb3JrfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      }
    ]
  },
  {
    id: 4,
    name: "Cơm Đĩa - Steam Rice Plate",
    description: "Steamed rice served with grilled meats and vegetables",
    items: [
      {
        id: "C11",
        name: "Cơm Sườn Nướng",
        vietnameseName: "Com Suon Nuong",
        description: "Steam rice w/ 2 char broiled pork chops",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1734771146123-b3bfa6e0fdd0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHx2aWV0bmFtZXNlJTIwcmljZSUyMHBsYXRlJTIwY29tJTIwZGlhJTIwcG9yayUyMGNob3B8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "C12",
        name: "Cơm Bì Sườn Nướng",
        vietnameseName: "Com Bi Suon Nuong",
        description: "Steam rice w/ char broiled sliced pork & char broiled pork chop",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1766050587783-1c90751275dd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHx2aWV0bmFtZXNlJTIwcmljZSUyMHBsYXRlJTIwY29tJTIwZGlhJTIwcG9yayUyMGNob3B8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "C13",
        name: "Cơm Bì Sườn Nướng Chả Giò",
        vietnameseName: "Com Bi Suon Nuong Cha Gio",
        description: "Steam rice w/ char broiled sliced pork, char broiled pork chop & egg roll",
        price: 12.65,
        image: "https://images.unsplash.com/photo-1734227476554-12629d32b23a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHx2aWV0bmFtZXNlJTIwcmljZSUyMHBsYXRlJTIwY29tJTIwZGlhJTIwcG9yayUyMGNob3B8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "C14",
        name: "Cơm Thịt Nướng",
        vietnameseName: "Com Thit Nuong",
        description: "Steam rice w/ char broiled sliced pork",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1513444195649-88bff43463b8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwcmljZSUyMHBsYXRlJTIwY29tJTIwZGlhJTIwcG9yayUyMGNob3B8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "C15",
        name: "Cơm Bì Thịt Nướng",
        vietnameseName: "Com Bi Thit Nuong",
        description: "Steam rice w/ char broiled sliced pork & shredded pork",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1766050587783-1c90751275dd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHx2aWV0bmFtZXNlJTIwcmljZSUyMHBsYXRlJTIwY29tJTIwZGlhJTIwcG9yayUyMGNob3B8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "C16",
        name: "Cơm Bì Thịt Nướng Chả Giò",
        vietnameseName: "Com Bi Thit Nuong Cha Gio",
        description: "Steam rice w/ char broiled sliced pork & fried egg",
        price: 12.65,
        image: "https://images.unsplash.com/photo-1734771146123-b3bfa6e0fdd0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHx2aWV0bmFtZXNlJTIwcmljZSUyMHBsYXRlJTIwY29tJTIwZGlhJTIwcG9yayUyMGNob3B8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "C17",
        name: "Cơm Gà Nướng",
        vietnameseName: "Com Ga Nuong",
        description: "Steam rice w/ char broiled chicken",
        price: 11.65,
        image: "https://images.unsplash.com/photo-1766050587783-1c90751275dd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHx2aWV0bmFtZXNlJTIwcmljZSUyMHBsYXRlJTIwY29tJTIwZGlhJTIwcG9yayUyMGNob3B8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "C18",
        name: "Cơm Đu Đủ Gà Chiên Giòn",
        vietnameseName: "Com Du Du Ga Chien Gion",
        description: "Steam rice w/ char broiled chicken & fried chicken",
        price: 12.65,
        image: "https://images.unsplash.com/photo-1734227476554-12629d32b23a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHx2aWV0bmFtZXNlJTIwcmljZSUyMHBsYXRlJTIwY29tJTIwZGlhJTIwcG9yayUyMGNob3B8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      }
    ]
  },
  {
    id: 5,
    name: "Cơm Chiên - Fried Rice",
    description: "Wok-tossed rice with fresh ingredients",
    items: [
      {
        id: "FR39",
        name: "Cơm Chiên Gà",
        vietnameseName: "Com Chien Ga",
        description: "Chicken Fried Rice",
        price: 9.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/flm4s6v4_image.png"
      },
      {
        id: "FR40",
        name: "Cơm Chiên Bò",
        vietnameseName: "Com Chien Bo",
        description: "Beef Fried Rice",
        price: 9.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/flm4s6v4_image.png"
      },
      {
        id: "FR41",
        name: "Cơm Chiên Tôm",
        vietnameseName: "Com Chien Tom",
        description: "Shrimp Fried Rice",
        price: 9.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/flm4s6v4_image.png"
      },
      {
        id: "FR42",
        name: "Cơm Chiên Đặc Biệt",
        vietnameseName: "Com Chien Dac Biet",
        description: "Combination Fried Rice",
        price: 10.85,
        featured: true,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/9b7cobtq_image.png"
      }
    ]
  },
  {
    id: 6,
    name: "Bò Kho - Beef Stew Soup",
    description: "Rich, aromatic, slow-cooked Vietnamese beef stew",
    items: [
      {
        id: "BK35",
        name: "Bánh Mì Bò Kho",
        vietnameseName: "Banh Mi Bo Kho",
        description: "French bread w/ beef stew",
        price: 11.65,
        featured: true,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/ykomvu8u_image.png"
      },
      {
        id: "BK36",
        name: "Hủ Tiếu Bò Kho",
        vietnameseName: "Hu Tieu Bo Kho",
        description: "Clear noodle w/ beef stew",
        price: 13.25,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/ykomvu8u_image.png"
      },
      {
        id: "BK37",
        name: "Mì Bò Kho",
        vietnameseName: "Mi Bo Kho",
        description: "Thin egg noodle w/ beef stew",
        price: 13.25,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/ykomvu8u_image.png"
      },
      {
        id: "BK38",
        name: "Hủ Tiếu Mì Bò Kho",
        vietnameseName: "Hu Tieu Mi Bo Kho",
        description: "Clear & thin egg noodle w/ beef stew",
        price: 13.25,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/ykomvu8u_image.png"
      }
    ]
  },
  {
    id: 7,
    name: "Mì - Hủ Tiếu",
    description: "Thin egg noodle and clear noodle soups",
    items: [
      {
        id: "M32",
        name: "Mì Thập Cẩm",
        vietnameseName: "Mi Thap Cam",
        description: "Thin egg noodle soup w/ BBQ pork, shrimp, ground pork, crab meat & squid",
        price: 13.25,
        image: "https://images.unsplash.com/photo-1730900979914-7e34981744b0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "M33",
        name: "Hủ Tiếu Thập Cẩm",
        vietnameseName: "Hu Tieu Thap Cam",
        description: "Clear noodle w/ BBQ pork, shrimp, ground pork, crab meat & squid",
        price: 13.25,
        image: "https://images.unsplash.com/photo-1741177330414-af2c3e7661fa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHw0fHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "M34",
        name: "Bún Riêu",
        vietnameseName: "Bun Rieu",
        description: "Vermicelli noodle with minced crab meat, tofu, blood cake and tomatoes",
        price: 13.25,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/8zvk7v35_image.png"
      },
      {
        id: "M35",
        name: "Bún Bò Huế",
        vietnameseName: "Bun Bo Hue",
        description: "Spicy Beef Noodle Soup",
        price: 13.25,
        image: "https://images.unsplash.com/photo-1697652974652-fe755a11cc93?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwzfHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "M36",
        name: "Mì Hoành Thận",
        vietnameseName: "Mi Hoanh Thuan",
        description: "Wonton Egg Noodle Soup",
        price: 13.25,
        image: "https://images.unsplash.com/photo-1730900979914-7e34981744b0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "M37",
        name: "Mì Quảng",
        vietnameseName: "Mi Quang",
        description: "Turmeric noodles with pork & shrimp with peanuts",
        price: 13.25,
        image: "https://images.unsplash.com/photo-1741177330414-af2c3e7661fa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHw0fHx2aWV0bmFtZXNlJTIwcGhvJTIwYmVlZiUyMHJhcmUlMjBzdGVhayUyMG5vb2RsZSUyMHNvdXB8ZW58MHx8fHwxNzc2Mzg5MDg5fDA&ixlib=rb-4.1.0&q=85"
      }
    ]
  },
  {
    id: 8,
    name: "Giải Khát - Beverages",
    description: "Authentic Vietnamese drinks and fresh smoothies",
    items: [
      {
        id: "GK43",
        name: "Cà Phê Đen Đá",
        vietnameseName: "Ca Phe Den Da",
        description: "Vietnamese Iced Black Coffee",
        price: 4.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/tmzob0uf_image.png"
      },
      {
        id: "GK44",
        name: "Cà Phê Sữa Nóng",
        vietnameseName: "Ca Phe Sua Nong",
        description: "Hot coffee w/ condensed milk",
        price: 4.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/67do8mwb_image.png"
      },
      {
        id: "GK45",
        name: "Cà Phê Sữa Đá",
        vietnameseName: "Ca Phe Sua Da",
        description: "Vietnamese Iced Coffee with Condensed Milk",
        price: 4.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/xt98h0pj_image.png"
      },
      {
        id: "GK46",
        name: "Đá Chanh",
        vietnameseName: "Da Chanh",
        description: "Fresh lemonade",
        price: 2.95,
        image: "https://images.unsplash.com/photo-1705322149807-f5ef99a313f9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwY29mZmVlJTIwc21vb3RoaWUlMjBmcmVzaCUyMGp1aWNlfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "GK47",
        name: "Soda Chanh",
        vietnameseName: "Soda Chanh",
        description: "Fresh lemonade w/ soda",
        price: 3.49,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/12e6t7ct_image.png"
      },
      {
        id: "GK48",
        name: "Sữa Đậu Nành",
        vietnameseName: "Sua Dau Nanh",
        description: "Soy bean milk (can)",
        price: 1.50,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/v0aujou1_image.png"
      },
      {
        id: "GK49",
        name: "Nước Ngọt",
        vietnameseName: "Nuoc Ngot",
        description: "Soft drink (can)",
        price: 1.50,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/f3z19gwb_image.png"
      },
      {
        id: "GK50",
        name: "Trà Đá",
        vietnameseName: "Tra Da",
        description: "Iced tea",
        price: 1.50,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/2n6lqd8m_image.png"
      },
      {
        id: "GK51",
        name: "Trà Nóng",
        vietnameseName: "Tra Nong",
        description: "Hot tea",
        price: 1.50,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/kz7sp1ai_image.png"
      },
      {
        id: "GK52",
        name: "Trà Thái",
        vietnameseName: "Tra Thai",
        description: "Thai Tea",
        price: 3.95,
        image: "https://images.unsplash.com/photo-1623123093752-b59353db6a5e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHx2aWV0bmFtZXNlJTIwY29mZmVlJTIwc21vb3RoaWUlMjBmcmVzaCUyMGp1aWNlfGVufDB8fHx8MTc3NjM4OTA4OXww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: "GK53",
        name: "Coconut Juice",
        description: "Refreshing coconut juice",
        price: 3.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/im8s6fj1_image.png"
      },
      {
        id: "TM54",
        name: "Sinh Tố Mãng Cầu",
        vietnameseName: "Sinh To Mang Cau",
        description: "Soursop smoothie drink",
        price: 4.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/5cb1y9zc_image.png"
      },
      {
        id: "TM55",
        name: "Sinh Tố Sầu Riêng",
        vietnameseName: "Sinh To Sau Rieng",
        description: "Durian smoothie drink",
        price: 4.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/vzeld252_image.png"
      },
      {
        id: "TM56",
        name: "Sinh Tố Mít",
        vietnameseName: "Sinh To Mit",
        description: "Jack fruit smoothie drink",
        price: 4.95,
        image: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/4rhv0y3u_image.png"
      }
    ]
  },
  {
    id: 9,
    name: "Extras",
    description: "Additional items and customizations",
    items: [
      {
        id: "E1",
        name: "French Bread (1)",
        price: 2.95
      },
      {
        id: "E2",
        name: "Fried Egg (1)",
        price: 1.50
      },
      {
        id: "E3",
        name: "Noodles",
        price: 4.00
      },
      {
        id: "E4",
        name: "Eggroll (1)",
        price: 2.00
      },
      {
        id: "E5",
        name: "Shrimp (3)",
        price: 4.00
      },
      {
        id: "E6",
        name: "Chicken Leg",
        price: 5.00
      },
      {
        id: "E7",
        name: "Pork Chop",
        price: 5.00
      },
      {
        id: "E8",
        name: "Meatballs (5)",
        price: 5.00
      },
      {
        id: "E9",
        name: "Sub Size",
        price: 1.00
      },
      {
        id: "E10",
        name: "Meat",
        price: 4.00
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
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/itl8to68_image.png",
    alt: "Pho Cuong Restaurant Evening Exterior",
    caption: "Welcome to Pho Cuong - Wichita's Best Vietnamese Restaurant"
  },
  {
    id: 2,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/c6iztztu_image.png",
    alt: "Restaurant Interior Dining Area",
    caption: "Colorful Vietnamese Decor & Comfortable Seating"
  },
  {
    id: 3,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/wpdagkfb_image.png",
    alt: "Welcome Reception Area",
    caption: "Warm Welcome with Traditional Vietnamese Decorations"
  },
  {
    id: 4,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/g44319ej_image.png",
    alt: "Dining Area Window View",
    caption: "Bright & Clean Dining Space with Vietnamese Lanterns"
  },
  {
    id: 5,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/cspluf4m_image.png",
    alt: "Vermicelli with Charbroiled Pork & Egg Roll",
    caption: "Authentic Bún Thịt Nướng - Perfectly Charbroiled"
  },
  {
    id: 6,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/lkplalku_image.png",
    alt: "Restaurant Interior with Koi Fish Art",
    caption: "Beautiful Dining Space with Vietnamese Cultural Art"
  },
  {
    id: 7,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/tjekez1s_image.png",
    alt: "Rice Plate with Charbroiled Pork Chops",
    caption: "Cơm Sườn Nướng - Grilled Pork Chops with Fried Egg"
  },
  {
    id: 8,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/hz41shsq_image.png",
    alt: "Bun Bo Hue Spicy Beef Noodle Soup",
    caption: "Bún Bò Huế - Spicy & Aromatic with Fresh Herbs"
  },
  {
    id: 9,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/vyuahwbw_image.png",
    alt: "Fresh Pho Noodles Being Lifted",
    caption: "Fresh Rice Noodles in Aromatic Broth"
  },
  {
    id: 10,
    url: "https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/lsp3whse_image.png",
    alt: "Mi Quang Turmeric Noodles",
    caption: "Mì Quảng - Turmeric Noodles with Pork & Crispy Crackers"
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

export const amenitiesAndServices = {
  accessibility: [
    { name: "Wheelchair accessible entrance", icon: "accessibility" },
    { name: "Wheelchair accessible parking lot", icon: "parking-square" },
    { name: "Wheelchair accessible restroom", icon: "accessibility" },
    { name: "Wheelchair accessible seating", icon: "armchair" }
  ],
  serviceOptions: [
    { name: "Dine-in", icon: "utensils" },
    { name: "Takeout", icon: "shopping-bag" },
    { name: "Delivery", icon: "truck" }
  ],
  highlights: [
    { name: "Great tea selection", icon: "coffee" },
    { name: "Serves local specialty", icon: "award" }
  ],
  popularFor: [
    { name: "Lunch", icon: "sun" },
    { name: "Dinner", icon: "moon" },
    { name: "Solo dining", icon: "user" }
  ],
  offerings: [
    { name: "Coffee", icon: "coffee" },
    { name: "Comfort food", icon: "heart" },
    { name: "Healthy options", icon: "leaf" },
    { name: "Quick bite", icon: "zap" },
    { name: "Small plates", icon: "utensils" },
    { name: "Vegetarian options", icon: "leaf" }
  ],
  diningOptions: [
    { name: "Lunch", icon: "sun" },
    { name: "Dinner", icon: "moon" },
    { name: "Dessert", icon: "ice-cream" },
    { name: "Table service", icon: "concierge" }
  ],
  atmosphere: [
    { name: "Casual", icon: "smile" },
    { name: "Quiet", icon: "volume-x" }
  ],
  planning: [
    { name: "Accepts reservations", icon: "calendar-check" }
  ],
  payments: [
    { name: "Credit cards", icon: "credit-card" },
    { name: "Debit cards", icon: "credit-card" },
    { name: "NFC mobile payments", icon: "smartphone" }
  ],
  children: [
    { name: "Good for kids", icon: "baby" },
    { name: "High chairs available", icon: "armchair" }
  ],
  parking: [
    { name: "Free parking lot", icon: "parking-circle" },
    { name: "Free street parking", icon: "map-pin" },
    { name: "Usually plenty of parking", icon: "check-circle" }
  ]
};
