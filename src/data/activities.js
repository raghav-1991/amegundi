import { img } from "./site";

/** "Team Outings and Adventure Activities for All Ages" – 18 activities */
export const activities = [
  { title: "Slack Line", image: img("slack-line-1.png") },
  { title: "Burma Loop", image: img("burma-loop-1.png") },
  { title: "Water Zorbing Ball", image: img("water-zorbing-ball.png") },
  { title: "Burma Bridge", image: img("burma-bridge-2.png") },
  { title: "Zig Zag Walk", image: img("zig-zag-walk-1.png") },
  { title: "Zip Line", image: img("zipline-2.png") },
  { title: "Kids Play Area", image: img("adventure-games-1.png") },
  { title: "Target Shooting", image: img("target-shooting-1.png") },
  { title: "Pedal Boating", image: img("pedal-boating-2.png") },
  { title: "Archery", image: img("archery-1.png") },
  { title: "Multi Vein", image: img("multi-vein-1.png") },
  { title: "Bamboo Walk", image: img("bamboo-walk-1.png") },
  { title: "Crossing Bridge", image: img("crossing-bridge.png") },
  { title: "High Rope Course", image: img("high-rope-course.png") },
  { title: "Mist Dance", image: img("mist-dance.png") },
  { title: "Trampoline", image: img("trampoline.png") },
  { title: "Sky Cycling", image: img("sky-cycling.png") },
  { title: "360 Degree Cycling", image: img("360-degree-cycling.png") },
];

/** Labels shown under each activity card */
const ropeGames = ["Slack Line", "Burma Loop", "Burma Bridge", "Zig Zag Walk", "Multi Vein", "Bamboo Walk"];
const paid = ["Zip Line", "Target Shooting", "Archery", "Water Zorbing Ball", "Sky Cycling", "360 Degree Cycling"];
export const activityTag = (title) =>
  ropeGames.includes(title) ? "Adventure Rope Game" : paid.includes(title) ? "Paid Activity" : "Adventure Games";

/** "Our Facilities" (home page) */
export const facilities = [
  {
    title: "Dining",
    icon: img("dining-facilities.svg"),
    text: "Indian, Chinese, and Continental delicacies with various vegetarian and non-vegetarian options.",
    image: img("dining-banner1.png"),
    path: "/dining",
  },
  {
    title: "Swimming Pool",
    icon: img("swimming-pool-facilities.svg"),
    text: "Pool access is part of every day-out package. Nylon or polyester swimwear is required.",
    image: img("gallery-carousel1.jpg"),
    path: "/one-day-outing-resorts-in-bangalore",
  },
  {
    title: "Events & Celebration",
    icon: img("events-and-celebration-facilities.svg"),
    text: "From lavish weddings and corporate conferences to intimate family reunions and grand parties.",
    image: img("events-1.png"),
    path: "/events-management",
  },
  {
    title: "Free Wi-Fi",
    icon: img("free-wifi-facilities.svg"),
    text: "Wi-Fi is available on the property, so you stay reachable even in the rural setting.",
    image: img("gallery-image-4.png"),
    path: "/contact-us",
  },
  {
    title: "Car Parking",
    icon: img("car-parking-facilities.svg"),
    text: "Car parking is available on the property at no extra charge, for both day visitors and overnight guests.",
    image: img("gallery-carousel5.jpg"),
    path: "/contact-us",
  },
  {
    title: "Kids Friendly",
    icon: img("kids-friendly-facilities.svg"),
    text: "Children get a dedicated play area, pool time, and open lawns to run around.",
    image: img("adventure-games-1.png"),
    path: "/adventure-resort-in-Bangalore",
  },
];

/** "Facilities and Activities" (Day Out page) */
export const dayOutFacilities = [
  { title: "Swimming Pool", icon: img("swimming-pool-facilities.svg") },
  { title: "Kids Play Area", icon: img("kids-play-area-activities.svg") },
  { title: "Outdoor Game", icon: img("outdoor-game-activities.svg") },
  { title: "Indoor Game", icon: img("indoor-game-activities.svg") },
  { title: "Mist Dance", icon: img("mist-dance-activities.svg") },
];

/** Team building games (Team Outing page) */
export const teamBuildingGames = [
  { title: "Clap", text: "A simple yet effective game to kickstart the day, the Clap game improves team members’ concentration over a 5-10 minute session." },
  { title: "Jump In, Jump Out", text: "This activity tests alertness and keeps the team engaged. With its 5-10 minute duration, it’s perfect for quick team engagement." },
  { title: "Position A to B", text: "Designed to enhance coordination, this activity is filled with fun and demands seamless teamwork." },
  { title: "Human Knot", text: "A more complex game that challenges the team to untangle themselves, fostering excellent coordination and communication." },
  { title: "River Strategies", text: "An advanced version of rock-paper-scissors, this game involves mind-reading and strategic thinking to outsmart opponents." },
  { title: "Key-Punch", text: "A challenging game that focuses on communication and time management, helping teams understand each other better." },
  { title: "Pressure Cooker", text: "Despite its simplicity, this game involves mental calculations and promotes knowledge sharing and coordination." },
  { title: "Tic Tac Toe", text: "A classic game that enhances problem-solving skills, spatial reasoning, and strategizing abilities." },
  { title: "Longest Chain", text: "In this engaging activity, teams compete to create the longest chain using their belongings, encouraging creativity and teamwork." },
  { title: "Pass The Ball", text: "Participants pass the ball without touching it directly, relying on props to carry it, which emphasizes coordination and teamwork." },
  { title: "Hands and Legs", text: "Starting simple and progressing to more complex challenges, this game requires participants to present a specific number of hands and legs as directed by the facilitator." },
];
