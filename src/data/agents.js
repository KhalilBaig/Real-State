const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop&fm=jpg`;

export const agents = [
  {
    id: "a1",
    name: "Eleanor Voss",
    title: "Founding Partner",
    region: "Los Angeles & Napa Valley",
    photo: img("photo-1580489944761-15a19d654956"),
    bio: "Eleanor founded Sterling & Rowe in 2011 after a decade advising family offices on trophy real estate. She has personally closed more than $2.1B in transactions across coastal California and wine-country estates.",
    specialties: ["Vineyard Estates", "Waterfront", "1031 Exchanges"],
    volume: "$2.1B+ career volume",
    phone: "(310) 555-0142",
    email: "eleanor@sterlingrowe.example",
  },
  {
    id: "a2",
    name: "Marcus Delgado",
    title: "Senior Broker, Southeast",
    region: "Miami & The Keys",
    photo: img("photo-1519085360753-af0119f7cbe7"),
    bio: "Marcus built his practice around Miami's new-development boom, representing buyers on eleven of the city's most prominent tower launches before moving fully into resale and private estates.",
    specialties: ["New Development", "Penthouses", "International Buyers"],
    volume: "$980M+ career volume",
    phone: "(305) 555-0118",
    email: "marcus@sterlingrowe.example",
  },
  {
    id: "a3",
    name: "Priya Nandakumar",
    title: "Senior Broker, Mountain & Desert",
    region: "Aspen & Scottsdale",
    photo: img("photo-1573496359142-b8d87734a5a2"),
    bio: "Priya spent six years in architectural design before moving into brokerage, giving her clients an unusually technical read on mountain and desert construction — from ski-access easements to passive-solar siting.",
    specialties: ["Mountain Estates", "New Construction", "Land Acquisition"],
    volume: "$740M+ career volume",
    phone: "(970) 555-0173",
    email: "priya@sterlingrowe.example",
  },
  {
    id: "a4",
    name: "Julian Ashworth",
    title: "Senior Broker, Northeast",
    region: "Manhattan & The Hamptons",
    photo: img("photo-1500648767791-00dcc994a43e"),
    bio: "A third-generation New Yorker, Julian specializes in prewar conversions and the East End's most private waterfront compounds, with a client roster built almost entirely on referral.",
    specialties: ["Prewar Residences", "Waterfront Estates", "Discreet Sales"],
    volume: "$1.4B+ career volume",
    phone: "(212) 555-0196",
    email: "julian@sterlingrowe.example",
  },
];

export const getAgentById = (id) => agents.find((a) => a.id === id);
