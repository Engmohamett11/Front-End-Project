// Demo data for motorcycles
export const motorcycles = [
  {
    id: 1,
    name: "Thunder Beast 1200",
    category: "Sport",
    price: 15999,
    engine: "1200cc V-Twin",
    power: "150 HP",
    torque: "120 Nm",
    weight: "210 kg",
    topSpeed: "280 km/h",
    description: "A powerful sport bike designed for speed enthusiasts. Features advanced aerodynamics and cutting-edge technology.",
    shortDescription: "High-performance sport bike with 1200cc engine",
    images: [
      "https://images.pexels.com/photos/2393816/pexels-photo-2393816.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/2393816/pexels-photo-2393816.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    inStock: true,
    featured: true
  },
  {
    id: 2,
    name: "Electric Rider X1",
    category: "Electric",
    price: 12500,
    engine: "Electric Motor",
    power: "100 HP",
    torque: "200 Nm",
    weight: "180 kg",
    topSpeed: "180 km/h",
    description: "Revolutionary electric motorcycle with zero emissions and instant torque delivery.",
    shortDescription: "Eco-friendly electric bike with instant torque",
    images: [
      "https://i.pinimg.com/1200x/a6/30/40/a6304087bb412cf4b33b30de15c6d581.jpg",
      "https://i.pinimg.com/736x/01/de/58/01de58c93a6baf56e3ecc29c8a1983a9.jpg"
    ],
    inStock: true,
    featured: true
  },
  {
    id: 3,
    name: "Cruiser Classic 800",
    category: "Cruiser",
    price: 11200,
    engine: "800cc V-Twin",
    power: "85 HP",
    torque: "95 Nm",
    weight: "250 kg",
    topSpeed: "160 km/h",
    description: "Classic cruiser design meets modern engineering. Perfect for long-distance touring.",
    shortDescription: "Comfortable cruiser for long rides",
    images: [
      "https://i.pinimg.com/1200x/47/73/e0/4773e026735360ae5eb1c064e9a65630.jpg",
      "https://i.pinimg.com/736x/a9/ab/79/a9ab799fc27354fc1b33f5847d73c790.jpg"
    ],
    inStock: true,
    featured: false
  },
  {
    id: 4,
    name: "Adventure Pro 1000",
    category: "Adventure",
    price: 13800,
    engine: "1000cc Parallel Twin",
    power: "95 HP",
    torque: "100 Nm",
    weight: "220 kg",
    topSpeed: "200 km/h",
    description: "Built for adventure seekers. Capable both on-road and off-road with premium suspension.",
    shortDescription: "Versatile adventure bike for all terrains",
    images: [
      "https://i.pinimg.com/1200x/cd/27/92/cd27923e54f3ff36bb24ad9ad56c3c1e.jpg",
      "https://i.pinimg.com/1200x/5a/87/0f/5a870fd749b38131f682b11af4b686a6.jpg"
    ],
    inStock: false,
    featured: true
  },
  {
    id: 5,
    name: "City Commuter 300",
    category: "Commuter",
    price: 4500,
    engine: "300cc Single",
    power: "25 HP",
    torque: "28 Nm",
    weight: "140 kg",
    topSpeed: "120 km/h",
    description: "Perfect for daily commuting with excellent fuel efficiency and easy handling.",
    shortDescription: "Efficient commuter bike for daily use",
    images: [
      "https://i.pinimg.com/1200x/fd/8d/8c/fd8d8c200ae710b251baffb9b2602a0a.jpg",
      "https://i.pinimg.com/736x/b5/72/78/b5727809304e236d7cb8d2e032a3f07c.jpg"
    ],
    inStock: true,
    featured: false
  },
  {
    id: 6,
    name: "Sport Racer 600",
    category: "Sport",
    price: 9800,
    engine: "600cc Inline-4",
    power: "120 HP",
    torque: "65 Nm",
    weight: "190 kg",
    topSpeed: "260 km/h",
    description: "Track-inspired sport bike with aggressive styling and race-bred performance.",
    shortDescription: "Track-ready sport bike with racing DNA",
    images: [
      "https://i.pinimg.com/736x/97/49/b8/9749b8d41d914a8ace57bff80c3c1b24.jpg",
      "https://images.pexels.com/photos/1119796/pexels-photo-1119796.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    inStock: true,
    featured: true
  }
];

export const categories = ["All", "Sport", "Electric", "Cruiser", "Adventure", "Commuter"];