// Each category has groups. Every group shares a "hint" (a sub-category) that is
// more specific than the category but still covers MANY words, so the imposter
// can't guess the exact word from the hint alone.
//
// cat() flattens groups into a words[] array where each word carries its hint.
function cat(name, emoji, groups) {
  const words = [];
  for (const g of groups) {
    for (const w of g.words) {
      words.push({ en: w.en, he: w.he, hint: g.hint });
    }
  }
  return { name, emoji, words };
}
// shorthand for a hint group
function g(hintEn, hintHe, words) {
  return { hint: { en: hintEn, he: hintHe }, words };
}
// shorthand for a word
function w(en, he) {
  return { en, he };
}

const CATEGORIES = {
  animals: cat({ en: "Animals", he: "חיות" }, "🐾", [
    g("Pet", "חיית מחמד", [
      w("Dog", "כלב"), w("Cat", "חתול"), w("Hamster", "אוגר"),
      w("Rabbit", "ארנב"), w("Parrot", "תוכי"), w("Goldfish", "דג זהב"),
      w("Turtle", "צב"), w("Canary", "קנרית"), w("Ferret", "חמוס"),
      w("Guinea pig", "שרקן"), w("Pony", "סוס פוני"),
    ]),
    g("Farm animal", "חיית משק", [
      w("Cow", "פרה"), w("Pig", "חזיר"), w("Horse", "סוס"),
      w("Sheep", "כבשה"), w("Goat", "עז"), w("Chicken", "תרנגולת"),
      w("Duck", "ברווז"), w("Donkey", "חמור"), w("Rooster", "תרנגול"),
      w("Turkey", "תרנגול הודו"), w("Goose", "אווז"), w("Bull", "פר"),
      w("Llama", "למה"),
    ]),
    g("Sea creature", "יצור ים", [
      w("Dolphin", "דולפין"), w("Shark", "כריש"), w("Whale", "לוויתן"),
      w("Octopus", "תמנון"), w("Crab", "סרטן"), w("Jellyfish", "מדוזה"),
      w("Seahorse", "סוסון ים"), w("Starfish", "כוכב ים"), w("Seal", "כלב ים"),
      w("Lobster", "לובסטר"), w("Squid", "דיונון"), w("Eel", "צלופח"),
      w("Stingray", "טריגון"), w("Clownfish", "דג ליצן"), w("Sea turtle", "צב ים"),
      w("Walrus", "ניבתן"),
    ]),
    g("Bird", "ציפור", [
      w("Eagle", "נשר"), w("Owl", "ינשוף"), w("Penguin", "פינגווין"),
      w("Flamingo", "פלמינגו"), w("Peacock", "טווס"), w("Pigeon", "יונה"),
      w("Ostrich", "יען"), w("Swan", "ברבור"), w("Crow", "עורב"),
      w("Sparrow", "דרור"), w("Seagull", "שחף"), w("Woodpecker", "נקר"),
      w("Hummingbird", "יונק הדבש"), w("Robin", "אדום החזה"), w("Stork", "חסידה"),
      w("Pelican", "שקנאי"),
    ]),
    g("Wild animal", "חיית בר", [
      w("Lion", "אריה"), w("Tiger", "נמר"), w("Elephant", "פיל"),
      w("Giraffe", "ג'ירפה"), w("Bear", "דוב"), w("Wolf", "זאב"),
      w("Fox", "שועל"), w("Kangaroo", "קנגורו"), w("Monkey", "קוף"),
      w("Zebra", "זברה"), w("Rhino", "קרנף"), w("Hippo", "היפופוטם"),
      w("Panda", "פנדה"), w("Cheetah", "ברדלס"), w("Leopard", "נמר מנומר"),
      w("Camel", "גמל"), w("Gorilla", "גורילה"), w("Sloth", "עצלן"),
      w("Raccoon", "רקון"), w("Hyena", "צבוע"), w("Gazelle", "צבי"),
    ]),
    g("Bug", "חרק", [
      w("Bee", "דבורה"), w("Ant", "נמלה"), w("Butterfly", "פרפר"),
      w("Spider", "עכביש"), w("Ladybug", "פרת משה רבנו"), w("Mosquito", "יתוש"),
      w("Grasshopper", "חגב"), w("Beetle", "חיפושית"), w("Dragonfly", "שפירית"),
      w("Caterpillar", "זחל"), w("Cricket", "צרצר"), w("Cockroach", "ג'וק"),
    ]),
    g("Reptile", "זוחל", [
      w("Snake", "נחש"), w("Lizard", "לטאה"), w("Iguana", "איגואנה"),
      w("Chameleon", "זיקית"), w("Gecko", "שממית"), w("Komodo dragon", "דרקון קומודו"),
    ]),
    g("Amphibian", "דו-חי", [
      w("Frog", "צפרדע"), w("Toad", "קרפדה"), w("Salamander", "סלמנדרה"),
      w("Newt", "טריטון"), w("Tadpole", "ראשן"),
    ]),
    g("Rodent", "מכרסם", [
      w("Mouse", "עכבר"), w("Rat", "חולדה"), w("Squirrel", "סנאי"),
      w("Beaver", "בונה"), w("Chipmunk", "צ'יפמאנק"), w("Mole", "חפרפרת"),
    ]),
  ]),

  food: cat({ en: "Food", he: "אוכל" }, "🍔", [
    g("Fast food", "מזון מהיר", [
      w("Pizza", "פיצה"), w("Hamburger", "המבורגר"), w("Hot dog", "נקניקייה"),
      w("French fries", "צ'יפס"), w("Taco", "טאקו"), w("Burrito", "בוריטו"),
      w("Fried chicken", "עוף מטוגן"), w("Nuggets", "נאגטס"), w("Falafel", "פלאפל"),
      w("Shawarma", "שווארמה"), w("Wrap", "ראפ"), w("Onion rings", "טבעות בצל"),
      w("Quesadilla", "קסדייה"),
    ]),
    g("Dessert", "קינוח", [
      w("Ice cream", "גלידה"), w("Cake", "עוגה"), w("Donut", "דונאט"),
      w("Cookie", "עוגייה"), w("Chocolate", "שוקולד"), w("Pancake", "פנקייק"),
      w("Brownie", "בראוני"), w("Pie", "פאי"), w("Cupcake", "קאפקייק"),
      w("Cheesecake", "עוגת גבינה"), w("Pudding", "פודינג"), w("Jelly", "ג'לי"),
      w("Macaron", "מקרון"), w("Tiramisu", "טירמיסו"), w("Lollipop", "סוכריה על מקל"),
    ]),
    g("Breakfast", "ארוחת בוקר", [
      w("Eggs", "ביצים"), w("Toast", "טוסט"), w("Cereal", "דגני בוקר"),
      w("Omelette", "חביתה"), w("Bagel", "בייגל"), w("Waffle", "וופל"),
      w("Yogurt", "יוגורט"), w("Croissant", "קרואסון"),
    ]),
    g("Pasta dish", "מנת פסטה", [
      w("Spaghetti", "ספגטי"), w("Lasagna", "לזניה"), w("Macaroni", "מקרוני"),
      w("Ravioli", "רביולי"), w("Penne", "פנה"),
    ]),
    g("Snack", "חטיף", [
      w("Popcorn", "פופקורן"), w("Pretzel", "בייגלה"), w("Crackers", "קרקרים"),
      w("Nuts", "אגוזים"), w("Candy", "סוכריות"), w("Chips", "חטיף תפוצ'יפס"),
      w("Granola bar", "חטיף גרנולה"), w("Rice cake", "פריכית אורז"),
    ]),
    g("Warm dish", "מנה חמה", [
      w("Soup", "מרק"), w("Stew", "תבשיל"), w("Rice", "אורז"),
      w("Noodles", "אטריות"), w("Curry", "קארי"), w("Dumplings", "כיסונים"),
      w("Schnitzel", "שניצל"), w("Meatballs", "קציצות"),
    ]),
    g("From the bakery", "מהמאפייה", [
      w("Bread", "לחם"), w("Baguette", "באגט"), w("Muffin", "מאפין"),
      w("Pita", "פיתה"), w("Roll", "לחמנייה"), w("Bun", "ביס"),
    ]),
    g("At the table", "על השולחן", [
      w("Salad", "סלט"), w("Sandwich", "כריך"), w("Cheese", "גבינה"),
      w("Butter", "חמאה"), w("Honey", "דבש"), w("Jam", "ריבה"),
      w("Ketchup", "קטשופ"), w("Salt", "מלח"),
    ]),
  ]),

  produce: cat({ en: "Fruit & Veg", he: "פירות וירקות" }, "🍎", [
    g("Fruit", "פרי", [
      w("Apple", "תפוח"), w("Banana", "בננה"), w("Orange", "תפוז"),
      w("Strawberry", "תות"), w("Grape", "ענב"), w("Watermelon", "אבטיח"),
      w("Mango", "מנגו"), w("Pineapple", "אננס"), w("Peach", "אפרסק"),
      w("Cherry", "דובדבן"), w("Lemon", "לימון"), w("Pear", "אגס"),
      w("Apricot", "משמש"), w("Plum", "שזיף"), w("Fig", "תאנה"),
      w("Pomegranate", "רימון"), w("Grapefruit", "אשכולית"), w("Melon", "מלון"),
    ]),
    g("Vegetable", "ירק", [
      w("Carrot", "גזר"), w("Potato", "תפוח אדמה"), w("Tomato", "עגבנייה"),
      w("Cucumber", "מלפפון"), w("Onion", "בצל"), w("Pepper", "פלפל"),
      w("Broccoli", "ברוקולי"), w("Corn", "תירס"), w("Lettuce", "חסה"),
      w("Eggplant", "חציל"), w("Pumpkin", "דלעת"), w("Mushroom", "פטרייה"),
      w("Zucchini", "קישוא"), w("Cauliflower", "כרובית"), w("Garlic", "שום"),
      w("Peas", "אפונה"), w("Beans", "שעועית"), w("Radish", "צנון"),
      w("Beet", "סלק"), w("Sweet potato", "בטטה"), w("Asparagus", "אספרגוס"),
    ]),
    g("Berry", "פרי יער", [
      w("Blueberry", "אוכמנית"), w("Raspberry", "פטל"), w("Blackberry", "פטל שחור"),
      w("Cranberry", "חמוצית"), w("Strawberry", "תות"),
    ]),
    g("Leafy green", "ירק עלים", [
      w("Spinach", "תרד"), w("Kale", "קייל"), w("Cabbage", "כרוב"),
      w("Celery", "סלרי"), w("Parsley", "פטרוזיליה"), w("Mint", "נענע"),
    ]),
    g("Tropical fruit", "פרי טרופי", [
      w("Mango", "מנגו"), w("Pineapple", "אננס"), w("Papaya", "פפאיה"),
      w("Coconut", "קוקוס"), w("Kiwi", "קיווי"), w("Passion fruit", "פסיפלורה"),
    ]),
  ]),

  places: cat({ en: "Places", he: "מקומות" }, "📍", [
    g("Building in town", "מבנה בעיר", [
      w("Hospital", "בית חולים"), w("School", "בית ספר"), w("Library", "ספרייה"),
      w("Bank", "בנק"), w("Museum", "מוזיאון"), w("Cinema", "קולנוע"),
      w("Restaurant", "מסעדה"), w("Supermarket", "סופרמרקט"),
      w("Hotel", "מלון"), w("Pharmacy", "בית מרקחת"), w("Post office", "דואר"),
      w("Police station", "תחנת משטרה"), w("Gas station", "תחנת דלק"),
      w("Bakery", "מאפייה"), w("Mall", "קניון"), w("Gym", "חדר כושר"),
    ]),
    g("Outdoor place", "מקום בחוץ", [
      w("Beach", "חוף"), w("Park", "פארק"), w("Forest", "יער"),
      w("Mountain", "הר"), w("Desert", "מדבר"), w("Lake", "אגם"),
      w("Cave", "מערה"), w("Waterfall", "מפל"), w("Island", "אי"),
      w("River", "נהר"), w("Jungle", "ג'ונגל"), w("Hill", "גבעה"),
      w("Swamp", "ביצה"), w("Meadow", "אחו"), w("Cliff", "צוק"),
    ]),
    g("Fun place", "מקום בילוי", [
      w("Zoo", "גן חיות"), w("Amusement park", "פארק שעשועים"),
      w("Stadium", "אצטדיון"), w("Aquarium", "אקווריום"), w("Circus", "קרקס"),
      w("Playground", "גן משחקים"), w("Water park", "פארק מים"),
      w("Theater", "תיאטרון"),
    ]),
  ]),

  jobs: cat({ en: "Jobs", he: "מקצועות" }, "💼", [
    g("Helping job", "מקצוע עזרה", [
      w("Doctor", "רופא"), w("Nurse", "אחות"), w("Firefighter", "כבאי"),
      w("Police officer", "שוטר"), w("Teacher", "מורה"), w("Lifeguard", "מציל"),
      w("Dentist", "רופא שיניים"), w("Paramedic", "חובש"), w("Vet", "וטרינר"),
      w("Therapist", "מטפל"), w("Social worker", "עובד סוציאלי"), w("Pharmacist", "רוקח"),
    ]),
    g("Creative job", "מקצוע יצירתי", [
      w("Artist", "אמן"), w("Musician", "מוזיקאי"), w("Writer", "סופר"),
      w("Actor", "שחקן"), w("Chef", "שף"), w("Photographer", "צלם"),
      w("Dancer", "רקדן"), w("Designer", "מעצב"),
    ]),
    g("Adventurous job", "מקצוע הרפתקני", [
      w("Astronaut", "אסטרונאוט"), w("Pilot", "טייס"), w("Soldier", "חייל"),
      w("Detective", "בלש"), w("Diver", "צוללן"), w("Explorer", "חוקר"),
      w("Race car driver", "נהג מרוצים"), w("Sailor", "מלח"),
    ]),
    g("Everyday job", "מקצוע יומיומי", [
      w("Farmer", "חקלאי"), w("Plumber", "שרברב"), w("Electrician", "חשמלאי"),
      w("Driver", "נהג"), w("Cashier", "קופאי"), w("Waiter", "מלצר"),
      w("Mechanic", "מכונאי"), w("Builder", "בנאי"), w("Baker", "אופה"),
      w("Barber", "ספר"),
    ]),
  ]),

  sports: cat({ en: "Sports", he: "ספורט" }, "🏅", [
    g("Ball sport", "ספורט כדור", [
      w("Soccer", "כדורגל"), w("Basketball", "כדורסל"), w("Tennis", "טניס"),
      w("Volleyball", "כדורעף"), w("Baseball", "בייסבול"), w("Golf", "גולף"),
      w("Cricket", "קריקט"), w("Rugby", "רוגבי"), w("Handball", "כדוריד"),
      w("Ping pong", "טניס שולחן"), w("Badminton", "בדמינטון"), w("Hockey", "הוקי"),
      w("Squash", "סקווש"), w("Bowling", "באולינג"), w("Dodgeball", "כדור נגוע"),
    ]),
    g("Water sport", "ספורט מים", [
      w("Swimming", "שחייה"), w("Surfing", "גלישה"), w("Diving", "צלילה"),
      w("Water polo", "כדורמים"), w("Rowing", "חתירה"), w("Sailing", "שיט"),
      w("Kayaking", "קיאקים"),
    ]),
    g("Winter sport", "ספורט חורף", [
      w("Skiing", "סקי"), w("Snowboarding", "סנובורד"),
      w("Ice skating", "החלקה על הקרח"), w("Ice hockey", "הוקי קרח"),
      w("Sledding", "מזחלות"),
    ]),
    g("Solo sport", "ספורט יחיד", [
      w("Boxing", "אגרוף"), w("Running", "ריצה"),
      w("Cycling", "רכיבה על אופניים"), w("Gymnastics", "התעמלות"),
      w("Archery", "קשתות"), w("Karate", "קראטה"), w("Wrestling", "היאבקות"),
      w("Weightlifting", "הרמת משקולות"),
    ]),
  ]),

  vehicles: cat({ en: "Vehicles", he: "כלי תחבורה" }, "🚗", [
    g("Road vehicle", "רכב כביש", [
      w("Car", "מכונית"), w("Bus", "אוטובוס"), w("Truck", "משאית"),
      w("Motorcycle", "אופנוע"), w("Bicycle", "אופניים"), w("Taxi", "מונית"),
      w("Van", "ואן"), w("Scooter", "קורקינט"), w("Jeep", "ג'יפ"),
      w("Pickup truck", "טנדר"), w("Limousine", "לימוזינה"), w("Tram", "חשמלית"),
    ]),
    g("Flying vehicle", "כלי טיס", [
      w("Airplane", "מטוס"), w("Helicopter", "מסוק"),
      w("Hot air balloon", "כדור פורח"), w("Rocket", "טיל"),
      w("Jet", "מטוס סילון"), w("Glider", "דאון"),
    ]),
    g("Water vehicle", "כלי שיט", [
      w("Boat", "סירה"), w("Ship", "אונייה"), w("Submarine", "צוללת"),
      w("Canoe", "קאנו"), w("Sailboat", "מפרשית"), w("Ferry", "מעבורת"),
      w("Yacht", "יאכטה"),
    ]),
    g("Work vehicle", "רכב עבודה", [
      w("Train", "רכבת"), w("Tractor", "טרקטור"), w("Ambulance", "אמבולנס"),
      w("Fire truck", "כבאית"), w("Crane", "מנוף"), w("Bulldozer", "דחפור"),
      w("Garbage truck", "משאית אשפה"),
    ]),
  ]),

  house: cat({ en: "The House", he: "הבית" }, "🏠", [
    g("Kitchen item", "פריט מטבח", [
      w("Fridge", "מקרר"), w("Oven", "תנור"), w("Microwave", "מיקרוגל"),
      w("Kettle", "קומקום"), w("Toaster", "מצנם"), w("Blender", "בלנדר"),
      w("Sink", "כיור"), w("Fork", "מזלג"), w("Spoon", "כף"), w("Plate", "צלחת"),
      w("Knife", "סכין"), w("Cup", "כוס"), w("Pot", "סיר"), w("Pan", "מחבת"),
      w("Bowl", "קערה"), w("Dishwasher", "מדיח כלים"),
    ]),
    g("Furniture", "רהיט", [
      w("Sofa", "ספה"), w("Chair", "כיסא"), w("Table", "שולחן"),
      w("Bed", "מיטה"), w("Wardrobe", "ארון"), w("Bookshelf", "כוננית"),
      w("Desk", "שולחן כתיבה"), w("Drawer", "מגירה"),
    ]),
    g("Bathroom item", "פריט אמבטיה", [
      w("Toilet", "אסלה"), w("Shower", "מקלחת"), w("Towel", "מגבת"),
      w("Toothbrush", "מברשת שיניים"), w("Mirror", "מראה"), w("Soap", "סבון"),
      w("Bathtub", "אמבטיה"),
    ]),
    g("Living room item", "פריט סלון", [
      w("Television", "טלוויזיה"), w("Lamp", "מנורה"), w("Clock", "שעון"),
      w("Carpet", "שטיח"), w("Curtains", "וילונות"), w("Remote", "שלט"),
      w("Cushion", "כרית"),
    ]),
  ]),

  clothing: cat({ en: "Clothing", he: "ביגוד" }, "👕", [
    g("Top", "חלק עליון", [
      w("Shirt", "חולצה"), w("T-shirt", "טי-שירט"), w("Sweater", "סוודר"),
      w("Jacket", "ז'קט"), w("Hoodie", "קפוצ'ון"), w("Coat", "מעיל"),
      w("Vest", "אפודה"),
    ]),
    g("Bottom", "חלק תחתון", [
      w("Pants", "מכנסיים"), w("Shorts", "מכנסיים קצרים"), w("Skirt", "חצאית"),
      w("Jeans", "ג'ינס"), w("Leggings", "טייץ"),
    ]),
    g("Footwear", "הנעלה", [
      w("Shoes", "נעליים"), w("Boots", "מגפיים"), w("Sandals", "סנדלים"),
      w("Sneakers", "נעלי ספורט"), w("Slippers", "נעלי בית"), w("Socks", "גרביים"),
    ]),
    g("Accessory", "אביזר", [
      w("Hat", "כובע"), w("Scarf", "צעיף"), w("Gloves", "כפפות"),
      w("Belt", "חגורה"), w("Sunglasses", "משקפי שמש"), w("Tie", "עניבה"),
      w("Watch", "שעון יד"), w("Bag", "תיק"), w("Necklace", "שרשרת"),
      w("Ring", "טבעת"), w("Earrings", "עגילים"), w("Umbrella", "מטרייה"),
    ]),
    g("Special outfit", "בגד מיוחד", [
      w("Pajamas", "פיג'מה"), w("Swimsuit", "בגד ים"), w("Dress", "שמלה"),
      w("Suit", "חליפה"), w("Uniform", "מדים"), w("Costume", "תחפושת"),
      w("Apron", "סינר"), w("Raincoat", "מעיל גשם"),
    ]),
  ]),

  nature: cat({ en: "Nature", he: "טבע" }, "🌳", [
    g("Weather", "מזג אוויר", [
      w("Rain", "גשם"), w("Snow", "שלג"), w("Wind", "רוח"), w("Storm", "סופה"),
      w("Rainbow", "קשת"), w("Fog", "ערפל"), w("Thunder", "רעם"),
      w("Lightning", "ברק"), w("Cloud", "ענן"), w("Hail", "ברד"),
      w("Tornado", "טורנדו"), w("Sunshine", "שמש"), w("Frost", "כפור"),
    ]),
    g("Plant", "צמח", [
      w("Tree", "עץ"), w("Flower", "פרח"), w("Grass", "דשא"),
      w("Cactus", "קקטוס"), w("Bush", "שיח"), w("Rose", "ורד"),
      w("Sunflower", "חמנייה"),
    ]),
    g("In the sky", "בשמיים", [
      w("Sun", "שמש"), w("Moon", "ירח"), w("Star", "כוכב"),
      w("Planet", "כוכב לכת"), w("Comet", "שביט"), w("Galaxy", "גלקסיה"),
    ]),
    g("Landscape", "נוף", [
      w("Mountain", "הר"), w("River", "נהר"), w("Ocean", "אוקיינוס"),
      w("Valley", "עמק"), w("Forest", "יער"), w("Volcano", "הר געש"),
      w("Glacier", "קרחון"), w("Canyon", "קניון"),
    ]),
  ]),

  body: cat({ en: "Human Body", he: "גוף האדם" }, "🧍", [
    g("Face part", "חלק בפנים", [
      w("Eye", "עין"), w("Nose", "אף"), w("Mouth", "פה"), w("Ear", "אוזן"),
      w("Cheek", "לחי"), w("Chin", "סנטר"), w("Forehead", "מצח"),
      w("Eyebrow", "גבה"), w("Tongue", "לשון"), w("Lips", "שפתיים"),
    ]),
    g("Limb part", "איבר", [
      w("Arm", "זרוע"), w("Leg", "רגל"), w("Hand", "יד"), w("Foot", "כף רגל"),
      w("Finger", "אצבע"), w("Knee", "ברך"), w("Elbow", "מרפק"),
      w("Shoulder", "כתף"), w("Wrist", "שורש כף היד"), w("Ankle", "קרסול"),
    ]),
    g("Inside the body", "בתוך הגוף", [
      w("Heart", "לב"), w("Brain", "מוח"), w("Lungs", "ריאות"),
      w("Stomach", "קיבה"), w("Bones", "עצמות"), w("Blood", "דם"),
      w("Muscle", "שריר"), w("Liver", "כבד"),
    ]),
  ]),

  music: cat({ en: "Music", he: "מוזיקה" }, "🎵", [
    g("String instrument", "כלי מיתר", [
      w("Guitar", "גיטרה"), w("Violin", "כינור"), w("Cello", "צ'לו"),
      w("Harp", "נבל"), w("Piano", "פסנתר"), w("Ukulele", "יוקלילי"),
      w("Banjo", "בנג'ו"),
    ]),
    g("Wind instrument", "כלי נשיפה", [
      w("Flute", "חליל"), w("Trumpet", "חצוצרה"), w("Saxophone", "סקסופון"),
      w("Clarinet", "קלרינט"), w("Trombone", "טרומבון"), w("Recorder", "חלילית"),
    ]),
    g("Percussion", "כלי הקשה", [
      w("Drums", "תופים"), w("Cymbals", "מצלתיים"), w("Tambourine", "תוף מרים"),
      w("Xylophone", "קסילופון"), w("Triangle", "משולש"), w("Maracas", "מרקאסים"),
    ]),
  ]),

  school: cat({ en: "School", he: "בית ספר" }, "🎒", [
    g("Supplies", "ציוד", [
      w("Pencil", "עיפרון"), w("Pen", "עט"), w("Eraser", "מחק"),
      w("Ruler", "סרגל"), w("Scissors", "מספריים"), w("Glue", "דבק"),
      w("Backpack", "תיק גב"), w("Notebook", "מחברת"), w("Marker", "טוש"),
      w("Crayon", "עיפרון צבעוני"),
    ]),
    g("Subject", "מקצוע לימוד", [
      w("Math", "מתמטיקה"), w("Science", "מדעים"), w("History", "היסטוריה"),
      w("Geography", "גאוגרפיה"), w("Art", "אמנות"), w("Music", "מוזיקה"),
      w("English", "אנגלית"), w("P.E.", "חינוך גופני"),
    ]),
    g("Place at school", "מקום בבית הספר", [
      w("Classroom", "כיתה"), w("Library", "ספרייה"), w("Gym", "אולם ספורט"),
      w("Cafeteria", "קפיטריה"), w("Schoolyard", "חצר"), w("Office", "מזכירות"),
    ]),
  ]),

  tech: cat({ en: "Technology", he: "טכנולוגיה" }, "💻", [
    g("Device", "מכשיר", [
      w("Phone", "טלפון"), w("Laptop", "מחשב נייד"), w("Tablet", "טאבלט"),
      w("Computer", "מחשב"), w("Television", "טלוויזיה"), w("Camera", "מצלמה"),
      w("Smartwatch", "שעון חכם"), w("Headphones", "אוזניות"), w("Printer", "מדפסת"),
      w("Speaker", "רמקול"), w("Microphone", "מיקרופון"), w("Drone", "רחפן"),
      w("Projector", "מקרן"), w("Router", "נתב"),
    ]),
    g("Gaming gear", "ציוד גיימינג", [
      w("Console", "קונסולה"), w("Controller", "שלט משחק"), w("Keyboard", "מקלדת"),
      w("Mouse", "עכבר"), w("Monitor", "מסך"), w("Joystick", "ג'ויסטיק"),
    ]),
    g("Online thing", "דבר מקוון", [
      w("Website", "אתר"), w("App", "אפליקציה"), w("Email", "אימייל"),
      w("Password", "סיסמה"), w("Wifi", "וויי-פיי"), w("Download", "הורדה"),
    ]),
  ]),

  movies: cat({ en: "Movies", he: "סרטים" }, "🎬", [
    g("Animated movie", "סרט מצויר", [
      w("Frozen", "לשבור את הקרח"), w("Shrek", "שרק"), w("Up", "למעלה"),
      w("Coco", "קוקו"), w("Cars", "מכוניות"), w("Toy Story", "צעצוע של סיפור"),
      w("Moana", "מואנה"), w("Encanto", "אנקנטו"), w("The Lion King", "מלך האריות"),
    ]),
    g("Superhero movie", "סרט גיבורי על", [
      w("Spider-Man", "ספיידרמן"), w("Batman", "באטמן"), w("Superman", "סופרמן"),
      w("Iron Man", "איירון מן"), w("The Avengers", "הנוקמים"),
      w("Black Panther", "הפנתר השחור"),
    ]),
    g("Adventure movie", "סרט הרפתקאות", [
      w("Jurassic Park", "פארק היורה"), w("Harry Potter", "הארי פוטר"),
      w("Pirates of the Caribbean", "שודדי הקאריביים"),
      w("Indiana Jones", "אינדיאנה ג'ונס"), w("Jumanji", "ג'ומנג'י"),
    ]),
  ]),

  drinks: cat({ en: "Drinks", he: "משקאות" }, "🥤", [
    g("Hot drink", "משקה חם", [
      w("Coffee", "קפה"), w("Tea", "תה"), w("Hot chocolate", "שוקו חם"),
      w("Cappuccino", "קפוצ'ינו"), w("Cider", "סיידר"),
    ]),
    g("Cold drink", "משקה קר", [
      w("Water", "מים"), w("Juice", "מיץ"), w("Lemonade", "לימונדה"),
      w("Milkshake", "מילקשייק"), w("Smoothie", "סמוזי"), w("Iced tea", "תה קר"),
      w("Milk", "חלב"),
    ]),
    g("Fizzy drink", "משקה מוגז", [
      w("Cola", "קולה"), w("Sprite", "ספרייט"), w("Fanta", "פאנטה"),
      w("Soda water", "סודה"), w("Energy drink", "משקה אנרגיה"),
    ]),
  ]),

  space: cat({ en: "Space", he: "חלל" }, "🚀", [
    g("Planet", "כוכב לכת", [
      w("Mercury", "כוכב חמה"), w("Venus", "נוגה"), w("Earth", "כדור הארץ"),
      w("Mars", "מאדים"), w("Jupiter", "צדק"), w("Saturn", "שבתאי"),
      w("Uranus", "אורנוס"), w("Neptune", "נפטון"),
    ]),
    g("Space object", "עצם בחלל", [
      w("Sun", "שמש"), w("Moon", "ירח"), w("Star", "כוכב"), w("Comet", "שביט"),
      w("Asteroid", "אסטרואיד"), w("Galaxy", "גלקסיה"), w("Black hole", "חור שחור"),
      w("Meteor", "מטאור"),
    ]),
    g("Space gear", "ציוד חלל", [
      w("Rocket", "טיל"), w("Astronaut", "אסטרונאוט"), w("Satellite", "לוויין"),
      w("Telescope", "טלסקופ"), w("Space station", "תחנת חלל"),
      w("Spacesuit", "חליפת חלל"), w("UFO", "עב\"ם"), w("Alien", "חייזר"),
    ]),
  ]),

  colors: cat({ en: "Colors & Shapes", he: "צבעים וצורות" }, "🎨", [
    g("Color", "צבע", [
      w("Red", "אדום"), w("Blue", "כחול"), w("Green", "ירוק"), w("Yellow", "צהוב"),
      w("Orange", "כתום"), w("Purple", "סגול"), w("Pink", "ורוד"), w("Brown", "חום"),
      w("Black", "שחור"), w("White", "לבן"), w("Gray", "אפור"),
    ]),
    g("Shade", "גוון", [
      w("Gold", "זהב"), w("Silver", "כסף"), w("Turquoise", "טורקיז"),
      w("Maroon", "בורדו"), w("Beige", "בז'"), w("Navy", "כחול כהה"),
    ]),
    g("Shape", "צורה", [
      w("Circle", "עיגול"), w("Square", "ריבוע"), w("Triangle", "משולש"),
      w("Rectangle", "מלבן"), w("Star", "כוכב"), w("Heart", "לב"),
      w("Diamond", "מעוין"), w("Oval", "אליפסה"), w("Hexagon", "משושה"),
    ]),
  ]),

  countries: cat({ en: "Countries", he: "מדינות" }, "🌍", [
    g("In Europe", "באירופה", [
      w("France", "צרפת"), w("Germany", "גרמניה"), w("Italy", "איטליה"),
      w("Spain", "ספרד"), w("England", "אנגליה"), w("Greece", "יוון"),
      w("Sweden", "שוודיה"), w("Poland", "פולין"),
    ]),
    g("In Asia", "באסיה", [
      w("China", "סין"), w("Japan", "יפן"), w("India", "הודו"),
      w("Thailand", "תאילנד"), w("Israel", "ישראל"), w("South Korea", "קוריאה הדרומית"),
      w("Vietnam", "וייטנאם"),
    ]),
    g("In the Americas", "ביבשת אמריקה", [
      w("USA", "ארצות הברית"), w("Canada", "קנדה"), w("Brazil", "ברזיל"),
      w("Mexico", "מקסיקו"), w("Argentina", "ארגנטינה"), w("Chile", "צ'ילה"),
    ]),
    g("In Africa", "באפריקה", [
      w("Egypt", "מצרים"), w("Nigeria", "ניגריה"), w("Kenya", "קניה"),
      w("Morocco", "מרוקו"), w("South Africa", "דרום אפריקה"), w("Ethiopia", "אתיופיה"),
    ]),
  ]),

  emotions: cat({ en: "Feelings", he: "רגשות" }, "😀", [
    g("Good feeling", "רגש טוב", [
      w("Happy", "שמח"), w("Excited", "נרגש"), w("Proud", "גאה"),
      w("Calm", "רגוע"), w("Grateful", "אסיר תודה"), w("Hopeful", "מלא תקווה"),
      w("Loved", "אהוב"),
    ]),
    g("Bad feeling", "רגש רע", [
      w("Sad", "עצוב"), w("Angry", "כועס"), w("Scared", "מפוחד"),
      w("Jealous", "מקנא"), w("Lonely", "בודד"), w("Worried", "מודאג"),
      w("Bored", "משועמם"), w("Tired", "עייף"),
    ]),
    g("Surprised feeling", "רגש של הפתעה", [
      w("Surprised", "מופתע"), w("Shocked", "בהלם"), w("Confused", "מבולבל"),
      w("Curious", "סקרן"), w("Amazed", "נדהם"),
    ]),
  ]),

  toys: cat({ en: "Toys & Games", he: "צעצועים ומשחקים" }, "🧸", [
    g("Toy", "צעצוע", [
      w("Doll", "בובה"), w("Teddy bear", "דובי"), w("Ball", "כדור"),
      w("Kite", "עפיפון"), w("Yo-yo", "יו-יו"), w("Puzzle", "פאזל"),
      w("Blocks", "קוביות"), w("Robot", "רובוט"), w("Toy car", "מכונית צעצוע"),
    ]),
    g("Board game", "משחק קופסה", [
      w("Chess", "שחמט"), w("Checkers", "דמקה"), w("Monopoly", "מונופול"),
      w("Dominoes", "דומינו"), w("Backgammon", "שש בש"), w("Cards", "קלפים"),
    ]),
    g("Outdoor game", "משחק חצר", [
      w("Tag", "תופסת"), w("Hide and seek", "מחבואים"), w("Hopscotch", "קלאס"),
      w("Jump rope", "קפיצה בחבל"), w("Marbles", "גולות"), w("Frisbee", "פריזבי"),
    ]),
  ]),

  tools: cat({ en: "Tools", he: "כלי עבודה" }, "🔧", [
    g("Hand tool", "כלי יד", [
      w("Hammer", "פטיש"), w("Screwdriver", "מברג"), w("Wrench", "מפתח ברגים"),
      w("Pliers", "צבת"), w("Saw", "מסור"), w("Drill", "מקדחה"), w("Chisel", "אזמל"),
    ]),
    g("Garden tool", "כלי גינה", [
      w("Shovel", "את"), w("Rake", "מגרפה"), w("Hoe", "מעדר"),
      w("Watering can", "משפך השקיה"), w("Wheelbarrow", "מריצה"), w("Hose", "צינור"),
    ]),
    g("Measuring tool", "כלי מדידה", [
      w("Ruler", "סרגל"), w("Tape measure", "מטר"), w("Level", "פלס"),
      w("Scale", "מאזניים"), w("Thermometer", "מדחום"),
    ]),
  ]),

  dinosaurs: cat({ en: "Dinosaurs", he: "דינוזאורים" }, "🦖", [
    g("Meat eater", "אוכל בשר", [
      w("T-Rex", "טי-רקס"), w("Velociraptor", "ולוצירפטור"),
      w("Spinosaurus", "ספינוזאורוס"), w("Allosaurus", "אלוזאורוס"),
    ]),
    g("Plant eater", "אוכל צמחים", [
      w("Brachiosaurus", "ברכיוזאורוס"), w("Triceratops", "טריצרטופס"),
      w("Stegosaurus", "סטגוזאורוס"), w("Brontosaurus", "ברונטוזאורוס"),
      w("Ankylosaurus", "אנקילוזאורוס"),
    ]),
    g("Flying or sea reptile", "זוחל מעופף או ימי", [
      w("Pterodactyl", "פטרודקטיל"), w("Pteranodon", "פטרנודון"),
      w("Mosasaurus", "מוזאזאורוס"), w("Plesiosaurus", "פלזיוזאורוס"),
    ]),
  ]),

  mythical: cat({ en: "Mythical Creatures", he: "יצורים מיתולוגיים" }, "🐉", [
    g("Magical creature", "יצור קסום", [
      w("Dragon", "דרקון"), w("Unicorn", "חד-קרן"), w("Fairy", "פיה"),
      w("Mermaid", "בת ים"), w("Phoenix", "עוף החול"), w("Pegasus", "פגסוס"),
    ]),
    g("Scary creature", "יצור מפחיד", [
      w("Vampire", "ערפד"), w("Werewolf", "איש זאב"), w("Zombie", "זומבי"),
      w("Ghost", "רוח רפאים"), w("Witch", "מכשפה"), w("Goblin", "גובלין"),
    ]),
    g("Giant creature", "יצור ענק", [
      w("Giant", "ענק"), w("Troll", "טרול"), w("Ogre", "מפלצת"),
      w("Cyclops", "קיקלופ"), w("Yeti", "יטי"), w("Kraken", "קראקן"),
    ]),
  ]),

  holidays: cat({ en: "Holidays", he: "חגים ואירועים" }, "🎉", [
    g("Holiday", "חג", [
      w("Christmas", "חג המולד"), w("Halloween", "האלווין"), w("Easter", "פסחא"),
      w("Hanukkah", "חנוכה"), w("Passover", "פסח"), w("Purim", "פורים"),
      w("Rosh Hashanah", "ראש השנה"), w("Thanksgiving", "חג ההודיה"),
    ]),
    g("Celebration", "חגיגה", [
      w("Birthday", "יום הולדת"), w("Wedding", "חתונה"), w("Party", "מסיבה"),
      w("Graduation", "סיום לימודים"), w("Anniversary", "יום נישואין"),
      w("New Year", "השנה החדשה"),
    ]),
  ]),

  camping: cat({ en: "Camping", he: "קמפינג" }, "⛺", [
    g("Camping gear", "ציוד קמפינג", [
      w("Tent", "אוהל"), w("Sleeping bag", "שק שינה"), w("Flashlight", "פנס"),
      w("Campfire", "מדורה"), w("Backpack", "תרמיל"), w("Compass", "מצפן"),
      w("Lantern", "פנס שדה"), w("Map", "מפה"),
    ]),
    g("In the wild", "בטבע", [
      w("Trail", "שביל"), w("Marshmallow", "מרשמלו"), w("Hiking", "טיול רגלי"),
      w("Fishing", "דיג"), w("Binoculars", "משקפת"), w("Bonfire", "מדורה גדולה"),
    ]),
  ]),

  landmarks: cat({ en: "Landmarks", he: "אתרים מפורסמים" }, "🗼", [
    g("Famous landmark", "ציון דרך מפורסם", [
      w("Eiffel Tower", "מגדל אייפל"), w("Statue of Liberty", "פסל החירות"),
      w("Pyramids", "הפירמידות"), w("Big Ben", "ביג בן"), w("Colosseum", "הקולוסיאום"),
      w("Great Wall", "החומה הסינית"), w("Leaning Tower of Pisa", "מגדל פיזה"),
      w("Taj Mahal", "טאג' מאהל"), w("Stonehenge", "סטונהנג'"),
    ]),
  ]),
};

// ---- Broad hints (Normal mode) ----
// Maps each SPECIFIC sub-hint (Easy mode) to a BROADER one. Several specific
// hints fold into the same broad hint, so Normal narrows things less than Easy
// but still more than just the category. Any specific hint not listed here
// falls back to itself.
function b(en, he) { return { en, he }; }
const BROAD_HINTS = {
  animals: {
    "Pet": b("A land animal", "חיית יבשה"),
    "Farm animal": b("A land animal", "חיית יבשה"),
    "Wild animal": b("A land animal", "חיית יבשה"),
    "Rodent": b("A land animal", "חיית יבשה"),
    "Sea creature": b("A water animal", "חיית מים"),
    "Bird": b("A flying animal", "חיה מעופפת"),
    "Bug": b("A small creature", "יצור קטן"),
    "Reptile": b("A small creature", "יצור קטן"),
    "Amphibian": b("A small creature", "יצור קטן"),
  },
  food: {
    "Dessert": b("Something sweet", "משהו מתוק"),
    "Fast food": b("A hot meal", "ארוחה חמה"),
    "Pasta dish": b("A hot meal", "ארוחה חמה"),
    "Warm dish": b("A hot meal", "ארוחה חמה"),
    "Breakfast": b("A light bite", "אוכל קל"),
    "Snack": b("A light bite", "אוכל קל"),
    "From the bakery": b("A light bite", "אוכל קל"),
    "At the table": b("A light bite", "אוכל קל"),
  },
  produce: {
    "Fruit": b("A fruit", "פרי"),
    "Berry": b("A fruit", "פרי"),
    "Tropical fruit": b("A fruit", "פרי"),
    "Vegetable": b("A vegetable", "ירק"),
    "Leafy green": b("A vegetable", "ירק"),
  },
  places: {
    "Building in town": b("A man-made place", "מקום מעשה ידי אדם"),
    "Fun place": b("A man-made place", "מקום מעשה ידי אדם"),
    "Outdoor place": b("A place in nature", "מקום בטבע"),
  },
  jobs: {
    "Helping job": b("A common job", "מקצוע נפוץ"),
    "Everyday job": b("A common job", "מקצוע נפוץ"),
    "Creative job": b("A special job", "מקצוע מיוחד"),
    "Adventurous job": b("A special job", "מקצוע מיוחד"),
  },
  sports: {
    "Ball sport": b("A land sport", "ספורט יבשתי"),
    "Solo sport": b("A land sport", "ספורט יבשתי"),
    "Winter sport": b("A land sport", "ספורט יבשתי"),
    "Water sport": b("A water sport", "ספורט מים"),
  },
  vehicles: {
    "Road vehicle": b("Goes on land", "נוסע ביבשה"),
    "Work vehicle": b("Goes on land", "נוסע ביבשה"),
    "Flying vehicle": b("Flies in the air", "טס באוויר"),
    "Water vehicle": b("Goes on water", "שט במים"),
  },
  house: {
    "Kitchen item": b("A kitchen or bathroom thing", "דבר במטבח או באמבטיה"),
    "Bathroom item": b("A kitchen or bathroom thing", "דבר במטבח או באמבטיה"),
    "Furniture": b("A furniture or living room thing", "רהיט או דבר בסלון"),
    "Living room item": b("A furniture or living room thing", "רהיט או דבר בסלון"),
  },
  clothing: {
    "Top": b("Worn on the body", "נלבש על הגוף"),
    "Bottom": b("Worn on the body", "נלבש על הגוף"),
    "Special outfit": b("Worn on the body", "נלבש על הגוף"),
    "Footwear": b("Worn on the feet", "נלבש על הרגליים"),
    "Accessory": b("An extra accessory", "אביזר נוסף"),
  },
  nature: {
    "Weather": b("In the air or sky", "באוויר או בשמיים"),
    "In the sky": b("In the air or sky", "באוויר או בשמיים"),
    "Plant": b("On the ground", "על הקרקע"),
    "Landscape": b("On the ground", "על הקרקע"),
  },
  body: {
    "Face part": b("On the outside", "חלק חיצוני"),
    "Limb part": b("On the outside", "חלק חיצוני"),
    "Inside the body": b("On the inside", "חלק פנימי"),
  },
  music: {
    "String instrument": b("A melody instrument", "כלי מנגינה"),
    "Wind instrument": b("A melody instrument", "כלי מנגינה"),
    "Percussion": b("A rhythm instrument", "כלי קצב"),
  },
  school: {
    "Supplies": b("A school object or place", "חפץ או מקום בבית הספר"),
    "Place at school": b("A school object or place", "חפץ או מקום בבית הספר"),
    "Subject": b("A school subject", "מקצוע לימוד"),
  },
  tech: {
    "Device": b("A gadget", "מכשיר"),
    "Gaming gear": b("A gadget", "מכשיר"),
    "Online thing": b("An online thing", "דבר מקוון"),
  },
  movies: {
    "Animated movie": b("A cartoon movie", "סרט מצויר"),
    "Superhero movie": b("An action movie", "סרט אקשן"),
    "Adventure movie": b("An action movie", "סרט אקשן"),
  },
  drinks: {
    "Hot drink": b("A warm drink", "משקה חם"),
    "Cold drink": b("A cold drink", "משקה קר"),
    "Fizzy drink": b("A cold drink", "משקה קר"),
  },
  space: {
    "Planet": b("A thing in space", "דבר בחלל"),
    "Space object": b("A thing in space", "דבר בחלל"),
    "Space gear": b("Space equipment", "ציוד חלל"),
  },
  colors: {
    "Color": b("A color", "צבע"),
    "Shade": b("A color", "צבע"),
    "Shape": b("A shape", "צורה"),
  },
  countries: {
    "In Europe": b("In Europe or Asia", "באירופה או אסיה"),
    "In Asia": b("In Europe or Asia", "באירופה או אסיה"),
    "In the Americas": b("In America or Africa", "באמריקה או אפריקה"),
    "In Africa": b("In America or Africa", "באמריקה או אפריקה"),
  },
  emotions: {
    "Good feeling": b("A positive feeling", "רגש חיובי"),
    "Bad feeling": b("A strong feeling", "רגש עז"),
    "Surprised feeling": b("A strong feeling", "רגש עז"),
  },
  toys: {
    "Toy": b("A toy", "צעצוע"),
    "Board game": b("A game", "משחק"),
    "Outdoor game": b("A game", "משחק"),
  },
  tools: {
    "Hand tool": b("A workshop tool", "כלי עבודה"),
    "Measuring tool": b("A workshop tool", "כלי עבודה"),
    "Garden tool": b("A garden tool", "כלי גינה"),
  },
  dinosaurs: {
    "Meat eater": b("A walking dinosaur", "דינוזאור יבשתי"),
    "Plant eater": b("A walking dinosaur", "דינוזאור יבשתי"),
    "Flying or sea reptile": b("A flying or sea reptile", "זוחל מעופף או ימי"),
  },
  mythical: {
    "Magical creature": b("A magical creature", "יצור קסום"),
    "Scary creature": b("A frightening creature", "יצור מפחיד"),
    "Giant creature": b("A frightening creature", "יצור מפחיד"),
  },
  holidays: {
    "Holiday": b("A special day", "יום מיוחד"),
    "Celebration": b("A special day", "יום מיוחד"),
  },
  camping: {
    "Camping gear": b("Something on a camping trip", "משהו בטיול קמפינג"),
    "In the wild": b("Something on a camping trip", "משהו בטיול קמפינג"),
  },
  landmarks: {
    "Famous landmark": b("A famous place", "מקום מפורסם"),
  },
};

// Attach hintSpecific + hintBroad to every word.
for (const [key, cat] of Object.entries(CATEGORIES)) {
  const map = BROAD_HINTS[key] || {};
  for (const word of cat.words) {
    word.hintSpecific = word.hint;
    word.hintBroad = map[word.hint.en] || word.hint;
  }
}
