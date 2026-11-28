const CATEGORY_CONFIG = {
  Technology:{icon:"⌁",color:"#eeecff",description:"Innovation, devices & the digital world",count:5},
  Science:{icon:"⚗",color:"#e5f7ee",description:"Nature, space & scientific discovery",count:5},
  "General Knowledge":{icon:"◎",color:"#fff1d9",description:"Facts from around the world",count:5},
  Mathematics:{icon:"∑",color:"#e8f1ff",description:"Numbers, logic & problem solving",count:5},
  "Computer Science":{icon:"⌘",color:"#eeeafe",description:"Code, systems & computational thinking",count:5},
  Sports:{icon:"◆",color:"#ffe9ea",description:"Games, teams & athletic achievements",count:5}
};

const QUESTION_BANK = {
Technology:[
{id:"T1",question:"What does HTTP stand for?",options:["HyperText Transfer Protocol","High Transfer Text Process","Hyperlink Transport Program","Host Text Transfer Path"],correctAnswer:"HyperText Transfer Protocol",explanation:"HTTP is the protocol used to transfer resources across the World Wide Web."},
{id:"T2",question:"Which technology allows devices to communicate wirelessly over short distances?",options:["Bluetooth","Ethernet","HTML","DNS"],correctAnswer:"Bluetooth",explanation:"Bluetooth uses short-range radio waves for wireless communication between devices."},
{id:"T3",question:"What is the main purpose of a graphics processing unit (GPU)?",options:["Store documents","Process visual and parallel workloads","Control internet access","Cool the computer"],correctAnswer:"Process visual and parallel workloads",explanation:"GPUs are specialized processors optimized for graphics and highly parallel computations."},
{id:"T4",question:"Which storage type is generally fastest for an operating system?",options:["DVD","Magnetic tape","SSD","Floppy disk"],correctAnswer:"SSD",explanation:"Solid-state drives have no moving parts and provide much faster access than magnetic storage."},
{id:"T5",question:"What does URL stand for?",options:["Uniform Resource Locator","Universal Record Link","User Reference Language","Unified Remote Loader"],correctAnswer:"Uniform Resource Locator",explanation:"A URL is the address used to locate a resource on the internet."}
],
Science:[
{id:"S1",question:"Which planet is known as the Red Planet?",options:["Venus","Mars","Jupiter","Mercury"],correctAnswer:"Mars",explanation:"Mars appears red because iron minerals in its soil oxidize."},
{id:"S2",question:"What is the chemical symbol for gold?",options:["Ag","Au","Gd","Go"],correctAnswer:"Au",explanation:"Au comes from the Latin word for gold, aurum."},
{id:"S3",question:"Which gas do plants absorb during photosynthesis?",options:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],correctAnswer:"Carbon dioxide",explanation:"Plants use carbon dioxide, water, and light to produce glucose and oxygen."},
{id:"S4",question:"What is the largest organ in the human body?",options:["Heart","Liver","Skin","Lungs"],correctAnswer:"Skin",explanation:"The skin is the body's largest organ by surface area and weight."},
{id:"S5",question:"What force keeps planets in orbit around the Sun?",options:["Magnetism","Gravity","Friction","Radiation"],correctAnswer:"Gravity",explanation:"The Sun's gravity continuously pulls planets toward it while their motion produces orbit."}
],
"General Knowledge":[
{id:"G1",question:"What is the capital city of Japan?",options:["Kyoto","Tokyo","Osaka","Sapporo"],correctAnswer:"Tokyo",explanation:"Tokyo is Japan's capital and most populous metropolitan area."},
{id:"G2",question:"Which is the largest ocean on Earth?",options:["Atlantic Ocean","Indian Ocean","Arctic Ocean","Pacific Ocean"],correctAnswer:"Pacific Ocean",explanation:"The Pacific Ocean covers more area than all Earth's land combined."},
{id:"G3",question:"How many continents are commonly recognized?",options:["Five","Six","Seven","Eight"],correctAnswer:"Seven",explanation:"The commonly taught model recognizes Africa, Antarctica, Asia, Europe, North America, Australia, and South America."},
{id:"G4",question:"Which language has the most native speakers worldwide?",options:["English","Mandarin Chinese","Spanish","Hindi"],correctAnswer:"Mandarin Chinese",explanation:"Mandarin Chinese has the largest number of native speakers."},
{id:"G5",question:"In which country would you find the pyramids of Giza?",options:["Mexico","Egypt","Peru","Jordan"],correctAnswer:"Egypt",explanation:"The Giza pyramid complex is located near Cairo, Egypt."}
],
Mathematics:[
{id:"M1",question:"What is 12 × 8?",options:["86","96","108","112"],correctAnswer:"96",explanation:"Eight groups of twelve equal ninety-six."},
{id:"M2",question:"What is the value of π rounded to two decimal places?",options:["3.12","3.14","3.16","3.18"],correctAnswer:"3.14",explanation:"Pi is approximately 3.14159, which rounds to 3.14."},
{id:"M3",question:"What is 15% of 200?",options:["15","30","45","60"],correctAnswer:"30",explanation:"200 × 0.15 = 30."},
{id:"M4",question:"What is the square root of 144?",options:["10","11","12","14"],correctAnswer:"12",explanation:"12 × 12 equals 144."},
{id:"M5",question:"How many degrees are in the angles of a triangle?",options:["180","270","360","540"],correctAnswer:"180",explanation:"The interior angles of every Euclidean triangle sum to 180 degrees."}
],
"Computer Science":[
{id:"C1",question:"Which data structure follows Last-In, First-Out (LIFO)?",options:["Queue","Stack","Array","Linked list"],correctAnswer:"Stack",explanation:"A stack removes the item most recently added first."},
{id:"C2",question:"Which language runs in a web browser by default?",options:["Python","JavaScript","C++","Ruby"],correctAnswer:"JavaScript",explanation:"Modern browsers provide JavaScript engines to run web scripts."},
{id:"C3",question:"What is binary 1010 equal to in decimal?",options:["8","10","12","14"],correctAnswer:"10",explanation:"1010 equals 8 + 2, or 10 in decimal."},
{id:"C4",question:"What does CSS primarily control?",options:["Database storage","Presentation and layout","Server routing","Encryption"],correctAnswer:"Presentation and layout",explanation:"CSS defines visual styling and responsive layout for web documents."},
{id:"C5",question:"Which complexity describes binary search on a sorted array?",options:["O(n)","O(log n)","O(n²)","O(1)"],correctAnswer:"O(log n)",explanation:"Binary search repeatedly halves the remaining sorted search interval."}
],
Sports:[
{id:"SP1",question:"How many players from one team are on the field in soccer?",options:["9","10","11","12"],correctAnswer:"11",explanation:"A soccer team fields 11 players, including one goalkeeper."},
{id:"SP2",question:"In tennis, what score follows 40–40?",options:["Game","Advantage","Deuce","Break"],correctAnswer:"Advantage",explanation:"At 40–40, the next point earns advantage to that player."},
{id:"SP3",question:"How long is a standard Olympic swimming pool?",options:["25 meters","50 meters","75 meters","100 meters"],correctAnswer:"50 meters",explanation:"An Olympic-size long-course swimming pool is 50 meters long."},
{id:"SP4",question:"Which sport uses a shuttlecock?",options:["Squash","Badminton","Table tennis","Volleyball"],correctAnswer:"Badminton",explanation:"Badminton players strike a feathered or synthetic shuttlecock."},
{id:"SP5",question:"How many points is a successful free throw worth in basketball?",options:["1","2","3","4"],correctAnswer:"1",explanation:"A successful free throw in basketball scores one point."}
]
};
