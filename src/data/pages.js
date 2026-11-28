import { img } from "./site";

/** Page copy taken from amegundi.com */

export const home = {
  title: "Experience Nature’s Charm with Amegundi Resort In Bangalore",
  // made by `npm run optimize-media` from banner-video-final.mp4 (65 MB original)
  heroVideo: img("banner-video-play.mp4"), // "watch the video" popup – 720p with audio
  heroVideoLarge: img("banner-video-540.mp4"), // muted background, wider screens
  heroVideoSmall: img("banner-video-360.mp4"), // muted background, phones
  heroPoster: img("banner-video-poster.webp"),
  intro: [
    "Welcome to Amegundi Resort, a hidden gem among the resorts in Bangalore. Nestled along the scenic Arkavathi River and surrounded by lush green jungles, Amegundi is the perfect getaway for those looking to reconnect with nature and enjoy a blend of adventure and relaxation. Whether you are planning a team outing, a family day trip, or a solo retreat, our resort offers something for everyone.",
    "Kanakapura is a heavenly destination that is just a few kilometers away from Bangalore, and Amegundi is the Best Resort in Kanakapura Road among all resorts near Bangalore. There are mesmerizing destinations on the way to make a fruitful addition to your travel diaries. If you are traveling from outer states, we request you to give us a chance for hospitality. We can help you plan your travel and your itinerary and also make your travel arrangements at a reasonable price.",
  ],
  activitiesTitle: "Team Outings and Adventure Activities for All Ages",
  activitiesIntro:
    "We offer a wide array of activities that make us one of the premier nature resorts in Bangalore. Some of our popular activities include:",
  teamOutingText:
    "If you’re searching for the best resorts in Bangalore for team outing, Amegundi is the ideal choice. Amegundi offers a range of team-building activities that foster cooperation and camaraderie among colleagues. Our resorts in Kanakapura Road for day outing are designed to provide a mix of relaxation and adventure, making your outing both productive and enjoyable.",
  packagesTitle: "PICK THE PACKAGE THAT BEST SUITS YOUR BUDGET",
  packagesIntro: "At Amegundi, we offer several exciting day out packages to cater to different preferences:",
  galleryTitle: "CHECKOUT OUR GALLERY",
  facilitiesTitle: "Our Facilities",
  facilitiesIntro: "We offer a unique array of facilities at our resort designed to enrich your experience during your stay with us.",
};

export const dayOut = {
  title: "Resorts in Bangalore for Day Outing",
  subtitle: "Resort for Day Outing",
  banners: ["day-out-platinum-package-1.png", "day-out-golden-package-1.png", "day-out-diamond-package-1.png"].map(img),
  intro:
    "Looking for the perfect getaway to unwind and rejuvenate Amegundi Resorts is the ultimate destination for a day out with family, friends, or colleagues. Situated amidst the serene landscapes just a short drive from the city, our resort offers an ideal escape from the hustle and bustle of urban life. Whether you’re planning a fun-filled family outing or a corporate team-building event, our resorts in Bangalore for day outing provide a blend of relaxation and adventure.",
  whyTitle: "Why Amegundi is the Top Choice for One Day Outing Resorts in Bangalore",
  why: "At Amegundi Resorts, we pride ourselves on being one of the finest one day outing resorts in Bangalore. Our well-curated packages ensure that every visitor has an unforgettable experience. Whether you’re here for a leisurely day by the pool or an action-packed adventure, our resort caters to all your needs. Our dedicated staff is committed to providing exceptional service, ensuring that your day out is nothing short of perfect.",
  packagesTitle: "PICK THE PACKAGE THAT BEST SUITS YOUR BUDGET",
  packagesIntro:
    "Planning a day out can be overwhelming, but at Amegundi Resorts, we make it easy with our comprehensive day out packages. Each package is designed to offer a mix of relaxation and adventure, catering to different preferences and budgets.",
  facilitiesTitle: "Facilities and Activities",
  facilitiesIntro:
    "You’ll get access to all the standard facilities during your day outing. You can also spend your lovely time playing our indoor games that include carroms, and table tennis. There are also arrangements for you to engage in outdoor games like Cricket, Volleyball, Basketball, and Badminton are available for your enjoyment.",
  closing:
    "If you’re searching for day out resorts in Kanakapura Road, Bangalore, Amegundi Resorts is the ideal choice. We also cater to those looking for corporate day outing resorts in Bangalore and night stay resorts in Bangalore.",
};

export const teamOuting = {
  title: "Best Resorts in Bangalore for Team Outing",
  banners: ["team-outing-banner1.jpg", "team-outing-banner2.png", "team-outing-banner3.png"].map(img),
  bannerTitle: "Great minds think alike, but great teams solve problems together.",
  bannerText: "There’s an extensive array of team-building exercises for bringing out spirit among friends and colleagues.",
  intro: [
    "Amegundi stands out among the best resorts in Bangalore for team outings. We invite you to experience the best of what one day team outing resorts in Bangalore have to offer. At Amegundi, we ensure your team outing is not only productive but also filled with fun and unforgettable moments. Our spacious conference hall can accommodate up to 200 members, making it ideal for any large group events. Plan your next team outing at Amegundi, where every activity is designed to bring your team closer and create lasting bonds.",
    "Our resort features spacious conference halls, lush green spaces, and numerous adventure activities, making it ideal for any group outing. Amegundi stands out among the best resorts in Bangalore for team outings due to our extensive range of activities designed to foster teamwork, enhance communication, and build stronger relationships.",
  ],
  outings: [
    {
      title: "Corporate Team Outing",
      image: img("corporate-team-outing.jpg"),
      text: "At Amegundi, we understand the importance of a well-organized corporate outing resort in Bangalore. Our team-building activities are crafted to boost morale and encourage collaboration. From simple icebreakers to complex problem-solving tasks, our activities cater to all skill levels and team sizes.",
    },
    {
      title: "Students Team Outing",
      image: img("students-team-outing.jpg"),
      text: "For student groups, we offer an exciting mix of fun and educational activities. Our programs are designed to enhance leadership skills, foster teamwork, and provide a memorable experience outside the classroom.",
    },
    {
      title: "Friends Team Outing",
      image: img("friends-team-outing.jpg"),
      text: "Gather your friends for an unforgettable adventure. Whether it’s a day filled with laughter and games or a relaxing evening by the campfire, Amegundi is the perfect place to reconnect and create lasting memories.",
    },
  ],
  gamesTitle: "Team Building Activities: Enhancing Skills and Building Bonds",
  gamesIntro: "At Amegundi, we offer a variety of team-building games that focus on concentration, coordination, and communication:",
  cta: "We have a spacious conference hall with a capacity to accommodate up to 200 members.",
};

export const events = {
  title: "Events Management",
  banners: ["event-management-banner1.jpg", "event-management-banner2.png", "events-management-banner3.png"].map(img),
  tabs: [
    {
      key: "photoshoot",
      label: "Photoshoot",
      images: ["photoshoot-1.png", "photo-shoot.jpg", "photoshoot-2.png", "photoshoot-3.png", "photoshoot-4.png", "photoshoot-5.png", "photoshoot-6.png"].map(img),
      text: "Capture precious moments with our breathtaking backdrop as the perfect setting for your couple shoots, pre & post-wedding shoots, and any other event photoshoots. Our resort offers a variety of stunning scenes and fun, creatively designed setups, ensuring beautiful memories with a seamless experience accompanied by impeccable service. Immerse yourselves in the tranquil surroundings and let our dedicated team cater to your every need. Book your exclusive photoshoot package now to experience unforgettable moments at our resort!",
    },
    {
      key: "event-host",
      label: "Event Host",
      images: ["events-1.png", "events-2.png", "events-3.png"].map(img),
      text: "Our resort offers a venue with luxurious space and elite services to aid you in arranging memorable events. With our expansive grounds and versatile facilities, we cater to all types of gatherings. From lavish weddings and corporate conferences to intimate family reunions and grand parties, our team ensures every event is flawlessly executed. Book your next event at our resort’s event-friendly picturesque surroundings and let us handle the details, making you comfortable enjoying an unforgettable experience.",
    },
  ],
};

export const school = {
  title: "School Packages",
  banners: ["school-package-banner1.jpg", "school-package-banner2.png", "school-package-banner3.png"].map(img),
  notice: "Students Packages are allowed only from (Monday – Thursday)",
  contact: "For pricing and further details, please contact +91-8929100666",
  menuTitle: "Menu Details",
  menu: [
    { time: "Breakfast Time :", timeValue: "09:00 AM", menu: "Breakfast Menu :", items: "Idly, Vada, Chutney, Sambar, Fresh Juice , Kesari bath Tea/Coffee for Teachers" },
    {
      time: "Lunch Time :",
      timeValue: "12:00 Noon",
      menu: "Lunch Menu :",
      items: "Green Salad, Poori, Chana masala, Fried Rice, Noodles, Gobi Manchurian (dry), Plain Curd, Steam Rice, Rasam & Paysam",
    },
    { time: "Snacks Time :", timeValue: "02:30 PM", menu: "Snacks Menu :", items: "Hot Badam Milk, Mix Bajji" },
  ],
  inclusiveTitle: "This package is inclusive of",
  inclusive: [
    "Indoor, Outdoor Games & Resort facilities.",
    "6 High rope adventures games for 10 yrs & above.",
    "The rate is all inclusive",
    "Usage of swimming pool (costume will be mandatory).",
    "20 students one teacher entry free",
    "Extra Teachers – 850 net",
  ],
  paid: "Zipline: 100/-, Archery : 50/-, Boating :50/-, Target shooting : 100/-, Water zorbing : 100/-",
};

export const dining = {
  title: "Dining",
  banners: ["dining-banner1.png", "dining-banner2.png", "dining-banner3.png"].map(img),
  heading: "Kitchen",
  text: "Enjoy the stunning, unique, and wide-ranging dining at Amegundi Resort, Kanakapura. Discover the best culinary delights and scrumptious food from our selection of Indian, Chinese, and Continental delicacies with various vegetarian and non-vegetarian options. A stunning decor, the best lounge music, and friendly service with a beautiful outlook offer the ultimate eating experience with peace of mind.",
  menuPdf: img("Food-Menu.pdf"),
};

export const adventure = {
  bannerTitle: "Adventure Resort In Bangalore",
  banners: ["adventure-game-banner-3.png", "adventure-game-banner-2.png", "adventure-game-banner-1.png"].map(img),
  title: "Experience Thrills at Our Adventure Resort in Bangalore",
  intro: [
    "At Amegundi, we pride ourselves on providing an unparalleled adventure experience. Our adventure resort in Bangalore features a High Ropes Challenge Course with six exciting obstacles designed to test your endurance and problem-solving skills. Take on the Burma Loop, Horizontal Net, Swinging Bridge, Vertical Net Crossing, and more. Whether you’re visiting with friends, family, or colleagues, our course promises an unforgettable adventure.",
    "Safety is our top priority. All activities are professionally handled by our experts, who ensure that every guest is educated about safety measures and proper usage of the equipment. Our trained marshals are always on hand to assist, making Amegundi the safest adventure resort in Bangalore.",
  ],
  sportsTitle: "Unleash the Fun with Adventure Sports in Bangalore",
  sports: [
    "Our resort is perfect for team outings, offering unique opportunities for team building and personal achievement. Companies seeking one day team outing resorts in Bangalore will find our location ideal for fostering camaraderie and boosting morale.",
    "For those seeking an overnight adventure, we offer night camping near Bangalore, complete with all necessary amenities to ensure a comfortable and memorable stay. Experience the magic of sleeping under the stars and waking up to the sounds of nature at one of the finest nature resorts in Bangalore.",
    "Engage in these thrilling activities that not only provide a rush of adrenaline but also enhance cognitive abilities through strategic planning and multitasking.",
  ],
  priceNote: "6 Adventure Games are complimentary, 5 Adventure Games are paid games.",
  priceText: "Price: Rs.1680/- per head including tax",
  time: "Time: 9:00 am to 6:00 pm",
  activitiesTitle: "Check Out Our Adventurous Activities",
  packagesIntro: "Find your ideal escape with our selection of packages, each promising a memorable and rejuvenating retreat",
  packages: [
    { title: "AC Room Double Sharing", image: img("ac-room-double-sharing.jpg"), path: "/standard-couple-rooms" },
    { title: "Non AC Wooden Cottage", image: img("non-ac-wooden-cottage.jpg"), path: "/non-ac-wooden-cottage" },
    { title: "AC Room Quad Sharing", image: img("ac-quad-sharing.jpg"), path: "/standard-quad-rooms" },
  ],
};

export const contactPage = {
  title: "Contact Us",
  formTitle: "PLEASE FILL THE FORM",
};

export const galleryBanner = ["gallery-banner2.png", "gallery-banner4.png", "gallery-img20.png"].map(img);
