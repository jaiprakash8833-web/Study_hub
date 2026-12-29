/* Study_Hub Phase 1: extracted original inline script 9. */

(function(){

 function shQuizGoBack(){
  const settings = document.getElementById("sh-quiz-setup");
  const screen = document.getElementById("sh-quiz-screen");
  const result = document.getElementById("sh-quiz-result");

  if(typeof timer !== "undefined"){
    clearInterval(timer);
  }

  settings.style.display = "block";
  screen.style.display = "none";
  result.style.display = "none";

  document.getElementById("sh-quiz-message").innerText = "";
}

document.getElementById("sh-quiz-back").onclick = shQuizGoBack;
document.getElementById("sh-quiz-result-back").onclick = shQuizGoBack; 
const banks = {
  "Class 9|Science": [

    // MATTER IN OUR SURROUNDINGS
    {q:"Which state of matter has a fixed shape and fixed volume?",o:["Solid","Liquid","Gas","Plasma"],a:0,d:"Easy"},
    {q:"What is the SI unit of temperature?",o:["Celsius","Kelvin","Fahrenheit","Joule"],a:1,d:"Easy"},
    {q:"Which process converts a liquid into vapour?",o:["Condensation","Freezing","Vaporisation","Sublimation"],a:2,d:"Easy"},
    {q:"Why does evaporation cause cooling?",o:["Particles lose energy","High-energy particles escape","Temperature increases","Particles stop moving"],a:1,d:"Medium"},
    {q:"Which substance undergoes sublimation?",o:["Salt","Sugar","Camphor","Sand"],a:2,d:"Easy"},
    {q:"At what temperature does water boil at standard atmospheric pressure?",o:["0°C","50°C","100°C","150°C"],a:2,d:"Easy"},
    {q:"The particles of matter are:",o:["Always stationary","Continuously moving","Without mass","Visible to naked eye"],a:1,d:"Easy"},
    {q:"Which factor increases the rate of evaporation?",o:["High humidity","Low temperature","Large surface area","Low wind speed"],a:2,d:"Medium"},
    {q:"What is the process of gas changing into liquid called?",o:["Evaporation","Condensation","Melting","Sublimation"],a:1,d:"Easy"},
    {q:"Why can gases be compressed easily?",o:["They have no mass","They have large spaces between particles","Their particles are fixed","They have strong attraction"],a:1,d:"Medium"},

    // IS MATTER AROUND US PURE
    {q:"A mixture of salt and water is a:",o:["Suspension","Colloid","Solution","Compound"],a:2,d:"Easy"},
    {q:"Which method separates cream from milk?",o:["Filtration","Centrifugation","Sublimation","Crystallisation"],a:1,d:"Easy"},
    {q:"Which mixture shows the Tyndall effect?",o:["True solution","Colloid","Pure water","Salt solution"],a:1,d:"Medium"},
    {q:"Which method is used to separate different gases from air?",o:["Filtration","Fractional distillation","Handpicking","Sedimentation"],a:1,d:"Medium"},
    {q:"Which of these is a pure substance?",o:["Air","Milk","Distilled water","Soil"],a:2,d:"Easy"},
    {q:"What is the size of particles in a true solution generally?",o:["Less than 1 nm","1–100 nm","More than 100 nm","Always visible"],a:0,d:"Hard"},
    {q:"Which technique separates an insoluble solid from a liquid?",o:["Filtration","Distillation","Chromatography","Sublimation"],a:0,d:"Easy"},
    {q:"Which of these is a heterogeneous mixture?",o:["Salt solution","Sugar solution","Air","Oil and water"],a:3,d:"Easy"},
    {q:"What is the dispersed phase in a colloid?",o:["The medium","The particles distributed","The solvent only","The container"],a:1,d:"Hard"},
    {q:"Which method can separate dyes in ink?",o:["Chromatography","Filtration","Decantation","Evaporation"],a:0,d:"Medium"},

    // ATOMS AND MOLECULES
    {q:"Who proposed the law of conservation of mass?",o:["Dalton","Lavoisier","Rutherford","Bohr"],a:1,d:"Medium"},
    {q:"What is the chemical symbol of sodium?",o:["S","So","Na","N"],a:2,d:"Easy"},
    {q:"What is the molecular mass of water?",o:["16 u","18 u","20 u","22 u"],a:1,d:"Easy"},
    {q:"How many atoms are present in one molecule of O2?",o:["1","2","3","4"],a:1,d:"Easy"},
    {q:"What is the valency of oxygen?",o:["1","2","3","4"],a:1,d:"Easy"},
    {q:"What is the formula of calcium chloride?",o:["CaCl","CaCl2","Ca2Cl","Ca2Cl2"],a:1,d:"Medium"},
    {q:"One mole contains approximately how many particles?",o:["6.022 × 10²³","3.14 × 10²³","9.8 × 10²³","1.6 × 10²³"],a:0,d:"Medium"},
    {q:"What is the atomicity of ozone (O3)?",o:["1","2","3","4"],a:2,d:"Easy"},
    {q:"What is the formula of aluminium oxide?",o:["AlO","AlO2","Al2O3","Al3O2"],a:2,d:"Hard"},
    {q:"What is the molecular mass of CO2?",o:["28 u","32 u","40 u","44 u"],a:3,d:"Medium"},

    // STRUCTURE OF THE ATOM
    {q:"Which subatomic particle has a negative charge?",o:["Proton","Neutron","Electron","Nucleus"],a:2,d:"Easy"},
    {q:"Who discovered the electron?",o:["Rutherford","J.J. Thomson","Chadwick","Bohr"],a:1,d:"Easy"},
    {q:"Who discovered the neutron?",o:["James Chadwick","Rutherford","Dalton","Goldstein"],a:0,d:"Medium"},
    {q:"The nucleus of an atom contains:",o:["Only electrons","Protons and neutrons","Only neutrons","Electrons and protons"],a:1,d:"Easy"},
    {q:"What is the atomic number equal to?",o:["Number of neutrons","Number of protons","Protons + neutrons","Number of shells"],a:1,d:"Easy"},
    {q:"What is the mass number of an atom?",o:["Protons only","Neutrons only","Protons + neutrons","Electrons + neutrons"],a:2,d:"Medium"},
    {q:"Isotopes have the same:",o:["Mass number","Number of neutrons","Atomic number","Physical mass"],a:2,d:"Medium"},
    {q:"How many electrons can the K shell hold at maximum?",o:["2","8","18","32"],a:0,d:"Easy"},
    {q:"What is the electronic configuration of sodium (atomic number 11)?",o:["2, 8, 1","2, 7, 2","2, 6, 3","2, 8, 2"],a:0,d:"Medium"},
    {q:"Which model proposed that electrons revolve in fixed energy shells?",o:["Dalton model","Thomson model","Bohr model","Rutherford model"],a:2,d:"Medium"},

    // THE FUNDAMENTAL UNIT OF LIFE
    {q:"What is the basic structural and functional unit of life?",o:["Tissue","Cell","Organ","Organ system"],a:1,d:"Easy"},
    {q:"Who discovered cells?",o:["Robert Hooke","Robert Brown","Darwin","Mendel"],a:0,d:"Easy"},
    {q:"Which organelle is called the powerhouse of the cell?",o:["Nucleus","Mitochondria","Ribosome","Golgi apparatus"],a:1,d:"Easy"},
    {q:"Which cell organelle controls most cell activities?",o:["Vacuole","Nucleus","Cell wall","Lysosome"],a:1,d:"Easy"},
    {q:"Which structure is present in plant cells but absent in animal cells?",o:["Cell membrane","Cytoplasm","Cell wall","Nucleus"],a:2,d:"Easy"},
    {q:"Which organelle helps in photosynthesis?",o:["Mitochondria","Chloroplast","Ribosome","Lysosome"],a:1,d:"Easy"},
    {q:"What is the jelly-like substance inside a cell called?",o:["Cytoplasm","Cell wall","Chromosome","Nucleolus"],a:0,d:"Easy"},
    {q:"Which organelle is involved in protein synthesis?",o:["Ribosome","Vacuole","Lysosome","Chloroplast"],a:0,d:"Medium"},
    {q:"Which organelle is called the suicide bag of the cell?",o:["Mitochondria","Lysosome","Golgi body","Nucleus"],a:1,d:"Medium"},
    {q:"What happens to a plant cell placed in a hypotonic solution?",o:["It shrinks","It becomes turgid","It bursts immediately","It loses its cell wall"],a:1,d:"Hard"},

    // TISSUES
    {q:"A group of similar cells performing a specific function is called:",o:["Organ","Tissue","Organ system","Organism"],a:1,d:"Easy"},
    {q:"Which plant tissue transports water?",o:["Phloem","Xylem","Epidermis","Cork"],a:1,d:"Easy"},
    {q:"Which tissue transports food in plants?",o:["Xylem","Phloem","Meristem","Collenchyma"],a:1,d:"Easy"},
    {q:"Which tissue is responsible for growth in plants?",o:["Permanent tissue","Meristematic tissue","Epidermis","Sclerenchyma"],a:1,d:"Easy"},
    {q:"Which tissue connects muscles to bones?",o:["Ligament","Tendon","Cartilage","Areolar tissue"],a:1,d:"Medium"},
    {q:"Which tissue connects bone to bone?",o:["Tendon","Ligament","Muscle","Nervous tissue"],a:1,d:"Medium"},
    {q:"Which muscle tissue is voluntary?",o:["Smooth muscle","Cardiac muscle","Striated muscle","All muscles"],a:2,d:"Medium"},
    {q:"Which tissue forms the lining of the mouth?",o:["Squamous epithelium","Nervous tissue","Bone","Blood"],a:0,d:"Medium"},
    {q:"Which tissue helps in the transmission of messages?",o:["Muscular tissue","Nervous tissue","Connective tissue","Epithelial tissue"],a:1,d:"Easy"},
    {q:"Which plant tissue provides flexibility to stems?",o:["Sclerenchyma","Collenchyma","Xylem","Cork"],a:1,d:"Hard"},

    // MOTION
    {q:"What is the SI unit of speed?",o:["m/s","km","m/s²","Newton"],a:0,d:"Easy"},
    {q:"What is the formula for speed?",o:["Distance × Time","Distance / Time","Time / Distance","Distance + Time"],a:1,d:"Easy"},
    {q:"A car travels 100 m in 20 seconds. Its speed is:",o:["2 m/s","5 m/s","10 m/s","20 m/s"],a:1,d:"Easy"},
    {q:"Which quantity has both magnitude and direction?",o:["Distance","Speed","Displacement","Time"],a:2,d:"Medium"},
    {q:"What is the SI unit of acceleration?",o:["m/s","m/s²","km/h","Newton"],a:1,d:"Easy"},
    {q:"A body moving with constant speed in a straight line has:",o:["Uniform motion","Non-uniform motion","Circular motion","Random motion"],a:0,d:"Easy"},
    {q:"The slope of a distance-time graph represents:",o:["Acceleration","Speed","Force","Momentum"],a:1,d:"Medium"},
    {q:"The slope of a velocity-time graph represents:",o:["Distance","Speed","Acceleration","Displacement"],a:2,d:"Medium"},
    {q:"A body starts from rest and reaches 20 m/s in 5 seconds. Its acceleration is:",o:["2 m/s²","4 m/s²","5 m/s²","10 m/s²"],a:1,d:"Medium"},
    {q:"What is the area under a velocity-time graph equal to?",o:["Acceleration","Displacement","Force","Speed"],a:1,d:"Hard"},

    // FORCE AND LAWS OF MOTION
    {q:"What is the SI unit of force?",o:["Joule","Newton","Watt","Pascal"],a:1,d:"Easy"},
    {q:"Newton's first law is also known as the law of:",o:["Gravitation","Inertia","Acceleration","Action"],a:1,d:"Easy"},
    {q:"Which law gives the relation F = ma?",o:["First law","Second law","Third law","Law of gravitation"],a:1,d:"Easy"},
    {q:"For every action, there is an equal and opposite reaction. This is:",o:["First law","Second law","Third law","Law of inertia"],a:2,d:"Easy"},
    {q:"What is the SI unit of momentum?",o:["kg m/s","kg m/s²","N/m","Joule"],a:0,d:"Medium"},
    {q:"A force of 10 N acts on a 2 kg object. Find its acceleration.",o:["2 m/s²","5 m/s²","10 m/s²","20 m/s²"],a:1,d:"Medium"},
    {q:"Why does a passenger move forward when a bus stops suddenly?",o:["Friction","Inertia of motion","Gravity","Magnetism"],a:1,d:"Medium"},
    {q:"What happens to momentum if velocity doubles and mass remains constant?",o:["It halves","It doubles","It becomes zero","It remains same"],a:1,d:"Medium"},
    {q:"A gun recoils after firing due to conservation of:",o:["Energy only","Momentum","Temperature","Pressure"],a:1,d:"Hard"},
    {q:"If the net external force on an object is zero, its momentum:",o:["Must increase","Must decrease","Remains constant","Becomes zero"],a:2,d:"Hard"},

    // GRAVITATION
    {q:"What is the approximate value of g on Earth?",o:["4.8 m/s²","6.8 m/s²","9.8 m/s²","12.8 m/s²"],a:2,d:"Easy"},
    {q:"Who proposed the universal law of gravitation?",o:["Einstein","Newton","Galileo","Bohr"],a:1,d:"Easy"},
    {q:"The force of gravitation between two objects is always:",o:["Repulsive","Attractive","Zero","Magnetic"],a:1,d:"Easy"},
    {q:"What is the SI unit of weight?",o:["Kilogram","Newton","Metre","Joule"],a:1,d:"Easy"},
    {q:"Weight is calculated using:",o:["W = m/g","W = mg","W = g/m","W = m + g"],a:1,d:"Medium"},
    {q:"What happens to the weight of an object on the Moon?",o:["It becomes six times","It becomes about one-sixth","It stays exactly same","It becomes zero"],a:1,d:"Medium"},
    {q:"What is the SI unit of universal gravitational constant G?",o:["N m²/kg²","N/kg","kg m/s","m/s²"],a:0,d:"Hard"},
    {q:"Why does an object in free fall accelerate?",o:["Due to friction","Due to gravity","Due to magnetism","Due to pressure"],a:1,d:"Easy"},
    {q:"What is the buoyant force?",o:["Downward force by air","Upward force by fluid","Force due to magnet","Force due to friction"],a:1,d:"Medium"},
    {q:"An object floats in a liquid when its average density is:",o:["Greater than liquid","Less than liquid","Always zero","Infinite"],a:1,d:"Hard"},

    // WORK AND ENERGY
    {q:"What is the SI unit of work?",o:["Newton","Joule","Watt","Pascal"],a:1,d:"Easy"},
    {q:"Work is done when a force causes:",o:["Only heating","Displacement","Only sound","No movement"],a:1,d:"Easy"},
    {q:"What is the formula for kinetic energy?",o:["mv","½mv²","mgh","F × d"],a:1,d:"Medium"},
    {q:"Potential energy due to height is:",o:["½mv²","mgh","ma","mv"],a:1,d:"Medium"},
    {q:"What is the SI unit of power?",o:["Joule","Newton","Watt","Kilogram"],a:2,d:"Easy"},
    {q:"One kilowatt is equal to:",o:["10 W","100 W","1000 W","10,000 W"],a:2,d:"Easy"},
    {q:"Which energy does a moving object possess?",o:["Potential energy","Kinetic energy","Chemical energy only","Nuclear energy"],a:1,d:"Easy"},
    {q:"If the speed of an object doubles, its kinetic energy becomes:",o:["Two times","Three times","Four times","Half"],a:2,d:"Hard"},
    {q:"The rate of doing work is called:",o:["Energy","Power","Force","Momentum"],a:1,d:"Easy"},
    {q:"According to the law of conservation of energy, energy:",o:["Can be created","Can be destroyed","Can change form but total energy is conserved","Always disappears"],a:2,d:"Medium"}
  ],
  
  "Class 9|English": [

    // UNIT 1 - HOW I TAUGHT MY GRANDMOTHER TO READ
    {q:"Who wrote 'How I Taught My Grandmother to Read'?",o:["Sudha Murty","Temsula Ao","Asha Nehemiah","Mitra Phukan"],a:0,d:"Easy"},
    {q:"What does the story mainly highlight?",o:["Importance of wealth","Lifelong learning","Adventure and travel","Sportsmanship"],a:1,d:"Easy"},
    {q:"What did the grandmother wish to achieve?",o:["Learn music","Learn to read","Become a doctor","Travel abroad"],a:1,d:"Easy"},
    {q:"What quality of the grandmother is most inspiring?",o:["Pride","Determination","Anger","Carelessness"],a:1,d:"Medium"},
    {q:"What can education give a person at any age?",o:["Only money","Independence and self-worth","Fame only","Physical strength"],a:1,d:"Medium"},

    // POEM - BHARAT OUR LAND
    {q:"Who wrote 'Bharat Our Land'?",o:["Rabindranath Tagore","Subramania Bharati","Sarojini Naidu","Robert Langley"],a:1,d:"Easy"},
    {q:"What is the central theme of the poem?",o:["Pride in India's heritage","Life in a foreign country","Industrial development","Personal sorrow"],a:0,d:"Easy"},
    {q:"Which mountain range represents India's natural grandeur?",o:["Aravalli","Himalayas","Vindhyas","Satpura"],a:1,d:"Easy"},
    {q:"What does the poem encourage readers to value?",o:["Only material wealth","Knowledge and self-belief","Luxury and comfort","Fame and power"],a:1,d:"Medium"},
    {q:"Which feeling is strongest in the poem?",o:["Fear","National pride","Jealousy","Regret"],a:1,d:"Medium"},

    // UNIT 2 - THE POT MAKER
    {q:"Who is the author of 'The Pot Maker'?",o:["Sudha Murty","Temsula Ao","Irene Chua","Maya Anthony"],a:1,d:"Easy"},
    {q:"What is the main focus of 'The Pot Maker'?",o:["A sports competition","A young girl's determination and craft","A musical performance","A journey by train"],a:1,d:"Easy"},
    {q:"What does the story highlight about traditional skills?",o:["They have no value","They are worth preserving","They should be forgotten","They are always easy"],a:1,d:"Medium"},
    {q:"What can a craftsperson's work provide besides income?",o:["Identity and dignity","Only entertainment","Political power","Fame in sports"],a:0,d:"Medium"},
    {q:"Which quality helps the central character face hurdles?",o:["Determination","Laziness","Arrogance","Indifference"],a:0,d:"Easy"},

    // POEM - GIFTS OF GRACE
    {q:"What does 'Gifts of Grace' honour?",o:["Only famous artists","Different honest vocations","Royal families","Military victories"],a:1,d:"Easy"},
    {q:"Which workers are mentioned in the poem's theme?",o:["Carpenters and boatmen","Actors and pilots only","Kings and soldiers","Doctors and scientists only"],a:0,d:"Medium"},
    {q:"What is the poem's attitude towards skilled labour?",o:["Disrespectful","Appreciative","Indifferent","Critical"],a:1,d:"Easy"},
    {q:"What should society recognise in sincere work?",o:["Its grace and artistry","Only its price","Its popularity","Its difficulty alone"],a:0,d:"Medium"},
    {q:"Which message best expresses the poem?",o:["Every honest vocation deserves respect","Only office work matters","Traditional crafts are useless","Work should be avoided"],a:0,d:"Medium"},

    // UNIT 3 - WINDS OF CHANGE
    {q:"What traditional object is discussed in 'Winds of Change'?",o:["Indian pankha","Wooden boat","Clay lamp","Musical flute"],a:0,d:"Easy"},
    {q:"What is the genre of 'Winds of Change'?",o:["A fairy tale","A documentary article","A play","A personal letter"],a:1,d:"Medium"},
    {q:"What does the article explore about the pankha?",o:["Its traditional craftsmanship","Its role in sports","Its use in farming only","Its musical notes"],a:0,d:"Medium"},
    {q:"What do regional variations of the pankha show?",o:["Cultural diversity","Identical traditions everywhere","Lack of creativity","Modern technology only"],a:0,d:"Hard"},
    {q:"Why is preserving traditional craftsmanship important?",o:["It protects cultural heritage","It stops all change","It removes local identity","It discourages creativity"],a:0,d:"Medium"},

    // POEM - CANVAS OF SOIL
    {q:"Who wrote 'Canvas of Soil'?",o:["Maya Anthony","David Roth","Charles Swain","Subramania Bharati"],a:0,d:"Easy"},
    {q:"What is soil compared to in the poem?",o:["A musical instrument","A painter's canvas","A mirror","A book"],a:1,d:"Easy"},
    {q:"What do seeds represent in the poem's imagery?",o:["Brushstrokes","Musical notes","Stones","Clouds"],a:0,d:"Medium"},
    {q:"What activity inspires the poem's imagery?",o:["Gardening","Driving","Swimming","Flying"],a:0,d:"Easy"},
    {q:"What does the poem encourage us to notice?",o:["Beauty in nature","Only city life","Machines and factories","The speed of travel"],a:0,d:"Medium"},

    // UNIT 4 - VITAMIN-M
    {q:"Who wrote 'Vitamin-M'?",o:["Asha Nehemiah","Temsula Ao","Sudha Murty","Mitra Phukan"],a:0,d:"Easy"},
    {q:"Which relationship is central to 'Vitamin-M'?",o:["A boy and his grandfather","Two school friends","A teacher and principal","A king and soldier"],a:0,d:"Easy"},
    {q:"Which quality is explored through the story?",o:["Empathy towards elderly people","Love of competition","Fear of nature","Desire for fame"],a:0,d:"Medium"},
    {q:"What does the story say about elderly people's dignity?",o:["It should be respected","It is unimportant","It depends on wealth","It should be ignored"],a:0,d:"Medium"},
    {q:"Which combination best describes the story's tone?",o:["Humour and concern","Horror and suspense","Anger and revenge","Mystery and fear"],a:0,d:"Hard"},

    // POEM - I CANNOT REMEMBER MY MOTHER
    {q:"Who wrote 'I Cannot Remember My Mother'?",o:["Rabindranath Tagore","Charles Swain","Robert Langley","David Roth"],a:0,d:"Easy"},
    {q:"Whose voice is heard in the poem?",o:["A child","A soldier","A teacher","A traveller"],a:0,d:"Easy"},
    {q:"How are memories suggested in the poem?",o:["Through sensory experiences","Through mathematical facts","Through political speeches","Through sports events"],a:0,d:"Medium"},
    {q:"What emotion is central to the poem?",o:["Love and longing","Greed","Jealousy","Pride in victory"],a:0,d:"Medium"},
    {q:"What does the poem suggest about memory?",o:["It can preserve emotional connections","It always disappears completely","It is only based on dates","It has no link with feelings"],a:0,d:"Hard"},

    // UNIT 5 - THE WORLD OF LIMITLESS POSSIBILITIES
    {q:"Who is featured in 'The World of Limitless Possibilities'?",o:["Dr. Deepa Malik","Sudha Murty","Maya Anthony","Temsula Ao"],a:0,d:"Easy"},
    {q:"What is the genre of this text?",o:["An interview","A poem","A play","A fairy tale"],a:0,d:"Easy"},
    {q:"Dr. Deepa Malik is known as a:",o:["Paralympic athlete","Classical singer","Potter","Film director"],a:0,d:"Easy"},
    {q:"What does her journey demonstrate?",o:["Resilience and determination","Avoiding challenges","Depending on fame","Rejecting teamwork"],a:0,d:"Medium"},
    {q:"What does the text teach about barriers?",o:["They can be faced with courage","They always end every dream","They cannot be challenged","They define a person's worth"],a:0,d:"Medium"},

    // POEM - NINE GOLD MEDALS
    {q:"Who wrote 'Nine Gold Medals'?",o:["David Roth","Robert Langley","Charles Swain","Maya Anthony"],a:0,d:"Easy"},
    {q:"What event is described in the poem?",o:["A race involving special athletes","A music concert","A school debate","A mountain expedition"],a:0,d:"Easy"},
    {q:"What do the athletes choose over competition?",o:["Empathy and solidarity","Personal fame","Anger","Indifference"],a:0,d:"Medium"},
    {q:"What is the poem's idea of true victory?",o:["Helping others succeed","Winning at any cost","Being faster than everyone","Receiving the biggest prize"],a:0,d:"Medium"},
    {q:"Which value is most strongly promoted?",o:["Inclusivity","Selfishness","Dishonesty","Pride"],a:0,d:"Easy"},

    // UNIT 6 - TWIN MELODIES
    {q:"Who wrote 'Twin Melodies'?",o:["Mitra Phukan","Asha Nehemiah","Irene Chua","Sudha Murty"],a:0,d:"Easy"},
    {q:"What is the genre of 'Twin Melodies'?",o:["A play","A documentary article","A letter","A biography"],a:0,d:"Easy"},
    {q:"What does the play celebrate?",o:["The expressive power of music","The power of money","The history of wars","The value of machines"],a:0,d:"Easy"},
    {q:"What can music connect across?",o:["Genres, generations and emotions","Only countries","Only languages","Only age groups"],a:0,d:"Medium"},
    {q:"What musical relationship does the play explore?",o:["Tradition and innovation","Silence and noise only","Music and mathematics only","Past and politics"],a:0,d:"Hard"},

    // POEM - A FRIEND FOUND IN MUSIC
    {q:"Who wrote 'A Friend Found in Music'?",o:["Bryanna T. Perkins","David Roth","Maya Anthony","Charles Swain"],a:0,d:"Easy"},
    {q:"How is music presented in the poem?",o:["As a dependable friend","As an enemy","As a burden","As a competition"],a:0,d:"Easy"},
    {q:"What can music offer during difficult moments?",o:["Solace and joy","Fear and confusion","Wealth and power","Fame and awards"],a:0,d:"Medium"},
    {q:"Music is described as a personal and cultural:",o:["Language","Machine","Building","Competition"],a:0,d:"Medium"},
    {q:"Which quality does the poem connect with music?",o:["Creativity","Dishonesty","Cruelty","Carelessness"],a:0,d:"Easy"},

    // UNIT 7 - CARRIER OF WORDS
    {q:"What is 'Carrier of Words' about?",o:["The life of a Gramin Dak Sewak","A famous musician","A pot-making competition","A school sports day"],a:0,d:"Easy"},
    {q:"What is the name of the central person in the article?",o:["Khetaram","Deepa Malik","Krishtakka","Dr. Kalam"],a:0,d:"Easy"},
    {q:"What does Khetaram deliver?",o:["Messages and letters","Medicines only","Newspapers only","Food supplies"],a:0,d:"Medium"},
    {q:"Where does the article's setting involve journeys?",o:["Across the desert","Across a glacier","Through a rainforest","Under the sea"],a:0,d:"Easy"},
    {q:"What do the delivered messages help sustain?",o:["Hope and trust","Competition and rivalry","Fear and anger","Wealth and fame"],a:0,d:"Medium"},

    // POEM - WORDS
    {q:"Who wrote the poem 'Words'?",o:["Charles Swain","David Roth","Robert Langley","Rabindranath Tagore"],a:0,d:"Easy"},
    {q:"What does the poem celebrate?",o:["The power of language","The power of machines","The beauty of buildings","The speed of vehicles"],a:0,d:"Easy"},
    {q:"When do words gain real value?",o:["When they are sincere","When they are very long","When they are difficult","When they are repeated often"],a:0,d:"Medium"},
    {q:"Which quality should accompany our words?",o:["Sincerity","Dishonesty","Pride","Anger"],a:0,d:"Easy"},
    {q:"What responsibility is connected with carrying words?",o:["Communicating them thoughtfully","Changing their meaning","Ignoring the speaker","Using them carelessly"],a:0,d:"Hard"},

    // UNIT 8 - FOLLOW THAT DREAM
    {q:"Who wrote 'Follow That Dream'?",o:["Irene Chua","Mitra Phukan","Temsula Ao","Asha Nehemiah"],a:0,d:"Easy"},
    {q:"What is the form of 'Follow That Dream'?",o:["A heartfelt letter","A play","A documentary article","A newspaper report"],a:0,d:"Easy"},
    {q:"Who is the letter addressed to?",o:["The writer's teenage daughter","A school principal","A sports coach","A neighbour"],a:0,d:"Medium"},
    {q:"What does the mother share in the letter?",o:["Guidance and life lessons","A sports score","A travel timetable","A business plan"],a:0,d:"Easy"},
    {q:"What is the main purpose of the mother's advice?",o:["To prepare her daughter for life's challenges","To discourage independence","To avoid responsibility","To seek fame"],a:0,d:"Medium"},

    // POEM - BELIEVE IN YOURSELF
    {q:"Who wrote 'Believe in Yourself'?",o:["Robert Langley","Charles Swain","David Roth","Subramania Bharati"],a:0,d:"Easy"},
    {q:"What is the central message of the poem?",o:["Have courage and self-belief","Avoid every challenge","Depend on others for every decision","Never try something new"],a:0,d:"Easy"},
    {q:"What is needed to shape one's future?",o:["Taking the first step","Waiting without action","Giving up quickly","Avoiding all risks"],a:0,d:"Medium"},
    {q:"How should a person face challenges?",o:["With courage","With dishonesty","With indifference","With fear alone"],a:0,d:"Easy"},
    {q:"What does the poem encourage readers to trust?",o:["Their own abilities","Luck alone","Other people's opinions only","Material possessions"],a:0,d:"Medium"},
    
    // ===== UNIT 1: HOW I TAUGHT MY GRANDMOTHER TO READ / BHARAT OUR LAND =====
    {q:"Who is the author of 'How I Taught My Grandmother to Read'?",o:["Sudha Murty","Temsula Ao","Mitra Phukan","Asha Nehemiah"],a:0,d:"Easy"},
    {q:"Who teaches the grandmother to read?",o:["Her son","Her granddaughter","Her neighbour","Her teacher"],a:1,d:"Easy"},
    {q:"What does the grandmother's journey represent?",o:["Lifelong learning","Business success","Sports training","Travelling"],a:0,d:"Medium"},
    {q:"What does literacy help the grandmother gain?",o:["Fame","Independence and self-worth","Wealth","Political power"],a:1,d:"Medium"},
    {q:"Which value is central to the story?",o:["Pride","Determination","Greed","Jealousy"],a:1,d:"Easy"},
    {q:"Who wrote the poem 'Bharat Our Land'?",o:["Rabindranath Tagore","Subramania Bharati","Charles Swain","Robert Langley"],a:1,d:"Easy"},
    {q:"What does 'Bharat Our Land' celebrate?",o:["Only modern cities","India's heritage and grandeur","Only sports","Foreign culture"],a:1,d:"Easy"},
    {q:"Which idea is encouraged by the poem?",o:["Self-belief","Laziness","Dishonesty","Fear"],a:0,d:"Medium"},
    {q:"What is a major theme shared by Unit 1 texts?",o:["Learning and pride","War and revenge","Trade and money","Machines and factories"],a:0,d:"Medium"},
    {q:"What lesson does the grandmother's story give?",o:["Learning has no age limit","Only children can learn","Books are unnecessary","Education is only for jobs"],a:0,d:"Hard"},

    // ===== UNIT 2: THE POT MAKER / GIFTS OF GRACE =====
    {q:"Who wrote 'The Pot Maker'?",o:["Temsula Ao","Sudha Murty","Irene Chua","David Roth"],a:0,d:"Easy"},
    {q:"What is the central interest of the young girl in 'The Pot Maker'?",o:["Pottery","Painting buildings","Singing","Dancing"],a:0,d:"Easy"},
    {q:"What does the story highlight about traditional skills?",o:["They have no value","They carry identity and tradition","They should be forgotten","They are only hobbies"],a:1,d:"Medium"},
    {q:"What does the young girl's determination show?",o:["Fear of change","Commitment to her passion","Dislike of learning","Carelessness"],a:1,d:"Medium"},
    {q:"What can craft work provide besides income?",o:["Identity and dignity","Only entertainment","Political authority","Fame without effort"],a:0,d:"Hard"},
    {q:"What is the poem 'Gifts of Grace' about?",o:["Honouring different vocations","Winning a race","Remembering childhood","Travelling"],a:0,d:"Easy"},
    {q:"Which workers are appreciated in the poem?",o:["Carpenters, boatmen and cooks","Only kings","Only soldiers","Only actors"],a:0,d:"Easy"},
    {q:"What quality makes honest work valuable?",o:["Sincerity","Dishonesty","Pride","Carelessness"],a:0,d:"Medium"},
    {q:"What does the poem teach us to respect?",o:["Skilled labour","Only expensive jobs","Only office work","Only famous people"],a:0,d:"Medium"},
    {q:"Which theme connects both pieces in Unit 2?",o:["Dignity of work","Space exploration","Political conflict","City traffic"],a:0,d:"Hard"},

    // ===== UNIT 3: WINDS OF CHANGE / CANVAS OF SOIL =====
    {q:"What traditional Indian object is discussed in 'Winds of Change'?",o:["Pankha","Veena","Charkha","Kite"],a:0,d:"Easy"},
    {q:"What is the main focus of 'Winds of Change'?",o:["Traditional fan heritage","Modern computers","Ocean animals","Mountain climbing"],a:0,d:"Easy"},
    {q:"What does the article highlight about pankhas?",o:["Craftsmanship and regional variety","Only their price","Their use in sports","Their musical sound"],a:0,d:"Medium"},
    {q:"What can traditional objects represent?",o:["Cultural identity","Only decoration","Nothing meaningful","Political power"],a:0,d:"Medium"},
    {q:"Which skill is important in making traditional crafts?",o:["Careful craftsmanship","Carelessness","Guesswork","Speed alone"],a:0,d:"Hard"},
    {q:"Who wrote 'Canvas of Soil'?",o:["Maya Anthony","Bryanna T. Perkins","Subramania Bharati","Charles Swain"],a:0,d:"Easy"},
    {q:"What does the poem compare soil to?",o:["A painter's canvas","A mirror","A road","A musical instrument"],a:0,d:"Easy"},
    {q:"What do seeds become in the poem's imagery?",o:["Brushstrokes","Musical notes","Letters","Stones"],a:0,d:"Medium"},
    {q:"Which activity is celebrated in 'Canvas of Soil'?",o:["Gardening","Driving","Swimming","Shopping"],a:0,d:"Easy"},
    {q:"What common idea links the two pieces?",o:["Beauty in traditional creativity","Competition in sports","Technology in offices","War and peace"],a:0,d:"Hard"},

    // ===== UNIT 4: VITAMIN-M / I CANNOT REMEMBER MY MOTHER =====
    {q:"Who wrote 'Vitamin-M'?",o:["Asha Nehemiah","Mitra Phukan","Temsula Ao","Irene Chua"],a:0,d:"Easy"},
    {q:"Which relationship is central to 'Vitamin-M'?",o:["A boy and his grandfather","Two classmates","A king and soldier","A teacher and principal"],a:0,d:"Easy"},
    {q:"Which quality is important in the story?",o:["Empathy","Greed","Dishonesty","Arrogance"],a:0,d:"Medium"},
    {q:"What does the story explore about elderly people?",o:["Dignity and independence","Their inability to learn","Their dislike of family","Their need for wealth"],a:0,d:"Medium"},
    {q:"Which two elements are woven into 'Vitamin-M'?",o:["Humour and concern","Anger and revenge","Fear and mystery","War and adventure"],a:0,d:"Hard"},
    {q:"Who wrote 'I Cannot Remember My Mother'?",o:["Rabindranath Tagore","Robert Langley","David Roth","Maya Anthony"],a:0,d:"Easy"},
    {q:"What is the central emotion in the poem?",o:["Love and remembrance","Anger","Jealousy","Excitement about travel"],a:0,d:"Easy"},
    {q:"How are memories of the mother suggested?",o:["Through sensory experiences","Through scientific facts","Through political speeches","Through sports events"],a:0,d:"Medium"},
    {q:"What can the poem teach about family relationships?",o:["They remain meaningful through memory","They have no importance","They depend only on money","They should be ignored"],a:0,d:"Medium"},
    {q:"Which theme connects the two Unit 4 texts?",o:["Family bonds and care","Business and trade","Machines and inventions","Travel and tourism"],a:0,d:"Hard"},

    // ===== UNIT 5: THE WORLD OF LIMITLESS POSSIBILITIES / NINE GOLD MEDALS =====
    {q:"Who is featured in 'The World of Limitless Possibilities'?",o:["Dr. Deepa Malik","Sudha Murty","Maya Anthony","Irene Chua"],a:0,d:"Easy"},
    {q:"What is the format of 'The World of Limitless Possibilities'?",o:["An interview","A play","A poem","A diary"],a:0,d:"Easy"},
    {q:"Dr. Deepa Malik is known as a:",o:["Paralympic athlete","Film director","Pot maker","Musician"],a:0,d:"Easy"},
    {q:"What does her journey demonstrate?",o:["Resilience and dignity","Fear of challenges","Dependence on luck","Avoiding hard work"],a:0,d:"Medium"},
    {q:"What is the main message of her journey?",o:["Barriers can be overcome","Success is impossible","Only luck matters","Challenges should be avoided"],a:0,d:"Hard"},
    {q:"Who wrote 'Nine Gold Medals'?",o:["David Roth","Charles Swain","Robert Langley","Subramania Bharati"],a:0,d:"Easy"},
    {q:"What kind of event is described in 'Nine Gold Medals'?",o:["A race involving special athletes","A music concert","A cooking contest","A school debate"],a:0,d:"Easy"},
    {q:"What do the athletes choose over competition?",o:["Empathy and helping others","Personal fame","Anger","Winning at any cost"],a:0,d:"Medium"},
    {q:"What does the poem suggest is real victory?",o:["Lifting others as we rise","Defeating everyone","Receiving money","Being famous"],a:0,d:"Medium"},
    {q:"Which value connects both pieces in Unit 5?",o:["Determination and inclusion","Greed and pride","Fear and silence","Competition alone"],a:0,d:"Hard"},

    // ===== UNIT 6: TWIN MELODIES / A FRIEND FOUND IN MUSIC =====
    {q:"Who wrote 'Twin Melodies'?",o:["Mitra Phukan","Asha Nehemiah","Temsula Ao","Maya Anthony"],a:0,d:"Easy"},
    {q:"What is the form of 'Twin Melodies'?",o:["A play","An interview","A documentary","A letter"],a:0,d:"Easy"},
    {q:"What is celebrated in the play?",o:["The expressive power of music","The power of money","The importance of machines","The history of sports"],a:0,d:"Easy"},
    {q:"What does the play show about music?",o:["It can cross boundaries","It belongs to one age only","It cannot express emotions","It has no cultural value"],a:0,d:"Medium"},
    {q:"What two musical approaches are brought together?",o:["Classical roots and contemporary forms","Silence and noise","Only folk and dance","Only old songs"],a:0,d:"Hard"},
    {q:"Who wrote 'A Friend Found in Music'?",o:["Bryanna T. Perkins","David Roth","Charles Swain","Robert Langley"],a:0,d:"Easy"},
    {q:"How is music presented in the poem?",o:["As a dependable friend","As an enemy","As a burden","As a competition"],a:0,d:"Easy"},
    {q:"What can music offer a person?",o:["Solace and joy","Only money","Only fame","Only silence"],a:0,d:"Medium"},
    {q:"Music is described as a personal and cultural:",o:["Language","Machine","Building","Competition"],a:0,d:"Medium"},
    {q:"Which theme links the two Unit 6 pieces?",o:["Music connects people and emotions","Money creates friendship","Travel changes weather","Work replaces art"],a:0,d:"Hard"},

    // ===== UNIT 7: CARRIER OF WORDS / WORDS =====
    {q:"What is Khetaram's occupation in 'Carrier of Words'?",o:["Gramin Dak Sewak","School principal","Pot maker","Musician"],a:0,d:"Easy"},
    {q:"Where does Khetaram travel for his work?",o:["Across the desert","Across the ocean","Through dense forests only","Across snowy mountains"],a:0,d:"Easy"},
    {q:"What does Khetaram deliver?",o:["Messages","Food","Furniture","Medicines only"],a:0,d:"Easy"},
    {q:"What do his journeys symbolise?",o:["Connecting families and sustaining hope","Winning competitions","Searching for treasure","Avoiding responsibility"],a:0,d:"Medium"},
    {q:"Which quality is honoured through Khetaram's work?",o:["Trust","Greed","Pride","Carelessness"],a:0,d:"Medium"},
    {q:"Who wrote the poem 'Words'?",o:["Charles Swain","David Roth","Robert Langley","Rabindranath Tagore"],a:0,d:"Easy"},
    {q:"What does the poem celebrate?",o:["The power of language","The power of machines","The beauty of money","The speed of travel"],a:0,d:"Easy"},
    {q:"When do words gain real value?",o:["When they are sincere and heartfelt","When they are very long","When they are difficult","When they are spoken loudly"],a:0,d:"Medium"},
    {q:"What responsibility comes with carrying others' words?",o:["Sharing them with care and trust","Changing them carelessly","Ignoring their meaning","Using them for fame"],a:0,d:"Hard"},
    {q:"Which theme connects both Unit 7 texts?",o:["Communication and trust","Sports and competition","Nature and gardening","Music and dance"],a:0,d:"Hard"},

    // ===== UNIT 8: FOLLOW THAT DREAM / BELIEVE IN YOURSELF =====
    {q:"Who wrote 'Follow That Dream'?",o:["Irene Chua","Maya Anthony","Asha Nehemiah","Temsula Ao"],a:0,d:"Easy"},
    {q:"What is the form of 'Follow That Dream'?",o:["A letter","A play","A poem","An interview"],a:0,d:"Easy"},
    {q:"Who is the letter addressed to?",o:["The writer's teenage daughter","A school principal","A neighbour","A friend from childhood"],a:0,d:"Medium"},
    {q:"What does the mother share in the letter?",o:["Wisdom and life lessons","A business plan","A travel timetable","A sports result"],a:0,d:"Easy"},
    {q:"What is the mother's purpose in writing?",o:["To guide her daughter through life's challenges","To discourage her daughter","To discuss only money","To describe a competition"],a:0,d:"Hard"},
    {q:"Who wrote 'Believe in Yourself'?",o:["Robert Langley","Charles Swain","David Roth","Subramania Bharati"],a:0,d:"Easy"},
    {q:"What is the central message of the poem?",o:["Face challenges with courage","Avoid every challenge","Depend only on luck","Give up after failure"],a:0,d:"Easy"},
    {q:"What is needed to shape one's future?",o:["Self-belief and action","Fear and hesitation","Dishonesty","Carelessness"],a:0,d:"Medium"},
    {q:"According to the poem, how does progress begin?",o:["By taking the first step","By waiting forever","By avoiding decisions","By blaming others"],a:0,d:"Medium"},
    {q:"Which theme connects both Unit 8 texts?",o:["Guidance, courage and self-belief","Wealth and business","Music and performance","Craft and tradition"],a:0,d:"Hard"},

    ],
 "Class 9|SST": [
  // Chapter 1: Understanding Social Science
  {q:"Social Science मुख्य रूप से किसका अध्ययन करता है?",o:["मानव समाज और उसके संबंधों का","केवल ग्रहों का","केवल रसायनों का","केवल मशीनों का"],a:0,d:"Easy"},
  {q:"इतिहास में मुख्य रूप से किसका अध्ययन किया जाता है?",o:["भविष्य का","अतीत की घटनाओं का","मौसम का","बाजार का"],a:1,d:"Easy"},
  {q:"भूगोल किससे संबंधित है?",o:["केवल भाषा से","केवल गणना से","पृथ्वी और मानव-पर्यावरण संबंधों से","केवल संगीत से"],a:2,d:"Easy"},
  {q:"अर्थशास्त्र का मुख्य विषय क्या है?",o:["संसाधनों का उपयोग और आर्थिक गतिविधियाँ","जीवों की बनावट","ग्रहों की गति","प्राचीन लिपियाँ"],a:0,d:"Medium"},
  {q:"राजनीति विज्ञान किसका अध्ययन करता है?",o:["पौधों का","शासन और राजनीतिक संस्थाओं का","चट्टानों का","समुद्री जीवों का"],a:1,d:"Medium"},
  {q:"सामाजिक विज्ञान में प्रमाणों का उपयोग क्यों किया जाता है?",o:["कहानी बनाने के लिए","अनुमान को तथ्य बताने के लिए","निष्कर्षों की जाँच के लिए","तथ्यों को छिपाने के लिए"],a:2,d:"Hard"},
  {q:"किसी समाज को समझने के लिए कौन-सा तरीका उपयोगी है?",o:["केवल एक विषय पढ़ना","विभिन्न सामाजिक विज्ञान विषयों को जोड़ना","सभी प्रमाणों को अनदेखा करना","केवल कल्पना करना"],a:1,d:"Hard"},

  // Chapter 2: Shaping of the Earth's Surface
  {q:"पृथ्वी की बाहरी ठोस परत को क्या कहते हैं?",o:["क्रोड","मेंटल","भूपर्पटी","वायुमंडल"],a:2,d:"Easy"},
  {q:"पृथ्वी के अंदर की गर्म पिघली हुई चट्टानी सामग्री को क्या कहते हैं?",o:["मैग्मा","हिमनद","रेत","जीवाश्म"],a:0,d:"Easy"},
  {q:"भूकंप का उद्गम पृथ्वी के अंदर जिस स्थान पर होता है, उसे क्या कहते हैं?",o:["केंद्र","अधिकेंद्र","क्रेटर","डेल्टा"],a:0,d:"Medium"},
  {q:"ज्वालामुखी से बाहर निकलने वाले मैग्मा को क्या कहते हैं?",o:["लावा","मिट्टी","धूल","भाप"],a:0,d:"Easy"},
  {q:"नदी द्वारा मिट्टी और चट्टानों के कटाव को क्या कहते हैं?",o:["निक्षेपण","अपरदन","संघनन","वाष्पीकरण"],a:1,d:"Medium"},
  {q:"हिमनद किससे बनते हैं?",o:["रेत से","जमे हुए बर्फ के विशाल संचय से","लावा से","गर्म हवा से"],a:1,d:"Medium"},
  {q:"डेल्टा सामान्यतः कहाँ बनता है?",o:["नदी के उद्गम पर","पर्वत की चोटी पर","नदी के मुहाने पर","रेगिस्तान के बीच"],a:2,d:"Hard"},

  // Chapter 3: Atmosphere and Climate
  {q:"वायुमंडल में सबसे अधिक मात्रा में कौन-सी गैस होती है?",o:["ऑक्सीजन","नाइट्रोजन","कार्बन डाइऑक्साइड","हाइड्रोजन"],a:1,d:"Easy"},
  {q:"मौसम का अर्थ क्या है?",o:["लंबे समय का औसत","किसी स्थान की दैनिक वायुमंडलीय दशा","केवल वर्षा","केवल तापमान"],a:1,d:"Easy"},
  {q:"जलवायु किसे कहते हैं?",o:["एक दिन का मौसम","लंबे समय की औसत मौसमी दशाएँ","एक घंटे की वर्षा","केवल हवा की दिशा"],a:1,d:"Medium"},
  {q:"वर्षा मापने के लिए किस यंत्र का उपयोग होता है?",o:["बैरोमीटर","वर्षामापी","थर्मामीटर","एनीमोमीटर"],a:1,d:"Easy"},
  {q:"वायुदाब मापने का यंत्र कौन-सा है?",o:["बैरोमीटर","कंपास","वर्षामापी","हाइग्रोमीटर"],a:0,d:"Medium"},
  {q:"समुद्र के पास के क्षेत्रों का तापमान सामान्यतः कम चरम क्यों होता है?",o:["समुद्र तापमान को संतुलित करता है","वहाँ सूर्य नहीं निकलता","वहाँ हवा नहीं चलती","वहाँ वर्षा नहीं होती"],a:0,d:"Hard"},
  {q:"ग्रीनहाउस प्रभाव में कौन-सी गैस महत्वपूर्ण भूमिका निभाती है?",o:["ऑक्सीजन","कार्बन डाइऑक्साइड","हीलियम","नियॉन"],a:1,d:"Medium"},

  // Chapter 4: Early Humans and Beginning of Civilisation
  {q:"प्रारंभिक मानव भोजन प्राप्त करने के लिए मुख्यतः क्या करते थे?",o:["शिकार और संग्रह","कारखाने चलाते थे","व्यापारिक बैंक चलाते थे","मशीनें बनाते थे"],a:0,d:"Easy"},
  {q:"प्रारंभिक मानव द्वारा उपयोग किए जाने वाले प्रमुख औजार किससे बने थे?",o:["प्लास्टिक","पत्थर","काँच","रबर"],a:1,d:"Easy"},
  {q:"कृषि के विकास से मानव जीवन में क्या बड़ा बदलाव आया?",o:["स्थायी बस्तियों का विकास","भोजन की आवश्यकता समाप्त","जल का उपयोग बंद","समाज का अंत"],a:0,d:"Medium"},
  {q:"पुरातत्वविद् मुख्यतः किसका अध्ययन करते हैं?",o:["भविष्य की घटनाओं का","भौतिक अवशेषों का","केवल मौसम का","केवल आधुनिक चुनावों का"],a:1,d:"Medium"},
  {q:"सभ्यता के विकास में नदी घाटियाँ क्यों महत्वपूर्ण रहीं?",o:["जल और उपजाऊ भूमि के कारण","वहाँ पानी नहीं था","वहाँ खेती असंभव थी","वहाँ कोई बस्ती नहीं बन सकती थी"],a:0,d:"Medium"},
  {q:"लेखन प्रणाली के विकास से किसमें सहायता मिली?",o:["रिकॉर्ड और जानकारी सुरक्षित रखने में","खेती रोकने में","नदियाँ बनाने में","मौसम बदलने में"],a:0,d:"Hard"},

  // Chapter 5: State and Society up to 1000 CE
  {q:"राज्य का एक प्रमुख तत्व क्या है?",o:["निश्चित क्षेत्र और शासन व्यवस्था","केवल जंगल","केवल बाजार","केवल परिवार"],a:0,d:"Easy"},
  {q:"प्राचीन अभिलेखों को समझने में किसका उपयोग होता है?",o:["शिलालेखों और ताम्रपत्रों का","केवल आधुनिक समाचारों का","केवल फिल्मों का","केवल मौसम रिपोर्ट का"],a:0,d:"Medium"},
  {q:"राजस्व का अर्थ क्या है?",o:["शासन को प्राप्त आय","केवल सैनिकों की संख्या","केवल खेती का औजार","केवल व्यापारिक मार्ग"],a:0,d:"Easy"},
  {q:"प्राचीन काल में व्यापार को बढ़ावा देने में किसका योगदान था?",o:["व्यापारिक मार्गों का","संपर्क बंद करने का","मुद्रा पर प्रतिबंध का","यात्रा रोकने का"],a:0,d:"Medium"},
  {q:"इतिहास के अध्ययन में सिक्के किस प्रकार के स्रोत हैं?",o:["मुद्राशास्त्रीय स्रोत","मौखिक स्रोत","जलवायु स्रोत","जैविक स्रोत"],a:0,d:"Hard"},
  {q:"किसी राज्य के प्रशासन में अधिकारी क्यों नियुक्त किए जाते थे?",o:["शासन चलाने और व्यवस्था बनाए रखने के लिए","खेती समाप्त करने के लिए","व्यापार रोकने के लिए","लोगों को शिक्षा से दूर रखने के लिए"],a:0,d:"Medium"},

  // Chapter 6: Democracy
  {q:"लोकतंत्र में अंतिम राजनीतिक शक्ति किसके पास मानी जाती है?",o:["जनता","केवल सेना","केवल राजा","केवल न्यायालय"],a:0,d:"Easy"},
  {q:"लोकतंत्र में नागरिकों को किसका अधिकार होना चाहिए?",o:["मतदान का","बिना कारण दंड देने का","दूसरों के अधिकार छीनने का","कानून से ऊपर रहने का"],a:0,d:"Easy"},
  {q:"लोकतांत्रिक शासन में चुनाव क्यों आवश्यक हैं?",o:["प्रतिनिधि चुनने के लिए","नागरिक अधिकार समाप्त करने के लिए","न्यायालय बंद करने के लिए","संविधान हटाने के लिए"],a:0,d:"Medium"},
  {q:"कानून के शासन का क्या अर्थ है?",o:["सभी कानून के अधीन हैं","केवल आम नागरिक कानून मानें","शासक कानून से ऊपर हैं","कानून की जरूरत नहीं"],a:0,d:"Medium"},
  {q:"लोकतंत्र में विपक्ष की भूमिका क्या होती है?",o:["सरकार के कार्यों की समीक्षा करना","सभी चुनाव रोकना","न्यायपालिका चलाना","संविधान समाप्त करना"],a:0,d:"Hard"},
  {q:"लोकतंत्र की सफलता के लिए क्या आवश्यक है?",o:["जागरूक नागरिक भागीदारी","सूचना पर रोक","असमान अधिकार","चुनावों का अभाव"],a:0,d:"Hard"},

  // Chapter 7: Elections
  {q:"भारत में लोकसभा चुनाव सामान्यतः कितने वर्ष के अंतराल पर होते हैं?",o:["2 वर्ष","3 वर्ष","5 वर्ष","7 वर्ष"],a:2,d:"Easy"},
  {q:"भारत में मतदान की न्यूनतम आयु कितनी है?",o:["16 वर्ष","18 वर्ष","21 वर्ष","25 वर्ष"],a:1,d:"Easy"},
  {q:"भारत में चुनाव कराने की जिम्मेदारी किसकी है?",o:["चुनाव आयोग","सर्वोच्च न्यायालय","वित्त आयोग","नीति आयोग"],a:0,d:"Easy"},
  {q:"गुप्त मतदान का मुख्य उद्देश्य क्या है?",o:["मतदाता की पसंद की गोपनीयता","मतदान रोकना","उम्मीदवारों की संख्या घटाना","मतगणना बंद करना"],a:0,d:"Medium"},
  {q:"चुनाव क्षेत्र को क्या कहा जाता है?",o:["निर्वाचन क्षेत्र","राजस्व क्षेत्र","औद्योगिक क्षेत्र","जलवायु क्षेत्र"],a:0,d:"Medium"},
  {q:"स्वतंत्र और निष्पक्ष चुनाव क्यों जरूरी हैं?",o:["जनता की वास्तविक पसंद सामने लाने के लिए","केवल एक दल को जिताने के लिए","मतदाताओं को रोकने के लिए","चुनाव परिणाम छिपाने के लिए"],a:0,d:"Hard"},
  {q:"मतदाता सूची में किसका नाम शामिल होता है?",o:["पात्र मतदाताओं का","सभी पर्यटकों का","केवल उम्मीदवारों का","केवल सरकारी कर्मचारियों का"],a:0,d:"Medium"},

  // Chapter 8: Building Blocks in Economics: The Problem of Choice
  {q:"आर्थिक समस्या का मूल कारण क्या है?",o:["सीमित संसाधन और असीमित इच्छाएँ","सभी इच्छाओं का पूरा होना","संसाधनों की कोई सीमा न होना","वस्तुओं की जरूरत न होना"],a:0,d:"Easy"},
  {q:"अवसर लागत का अर्थ क्या है?",o:["अगले सर्वोत्तम विकल्प का त्याग","कुल कमाई","बाजार की कीमत","बिना खर्च का लाभ"],a:0,d:"Medium"},
  {q:"उत्पादन के लिए किसकी आवश्यकता होती है?",o:["संसाधनों की","केवल इच्छाओं की","केवल विज्ञापन की","केवल मुद्रा छापने की"],a:0,d:"Easy"},
  {q:"जब संसाधन सीमित हों तो व्यक्ति को क्या करना पड़ता है?",o:["चयन करना पड़ता है","सभी इच्छाएँ एक साथ पूरी करनी पड़ती हैं","संसाधन अनंत हो जाते हैं","उत्पादन बंद हो जाता है"],a:0,d:"Medium"},
  {q:"वस्तु का उपभोग किसे कहते हैं?",o:["वस्तु या सेवा का उपयोग","वस्तु का उत्पादन","वस्तु का निर्यात","वस्तु का भंडारण"],a:0,d:"Easy"},
  {q:"किसी निर्णय की अवसर लागत कैसे पहचानी जाती है?",o:["त्यागे गए सर्वोत्तम विकल्प से","केवल कुल आय से","केवल विज्ञापन से","केवल कर से"],a:0,d:"Hard"},

  // Chapter 9: The Price Puzzle: What Drives the Market
  {q:"बाजार में कीमत मुख्यतः किनके प्रभाव से निर्धारित होती है?",o:["मांग और आपूर्ति","केवल मौसम","केवल जनसंख्या","केवल सरकार"],a:0,d:"Easy"},
  {q:"मांग का अर्थ क्या है?",o:["किसी कीमत पर खरीदने की इच्छा और क्षमता","केवल वस्तु बनाना","वस्तु का भंडारण","वस्तु का निर्यात"],a:0,d:"Easy"},
  {q:"आपूर्ति का अर्थ क्या है?",o:["विक्रेताओं द्वारा बिक्री के लिए उपलब्ध मात्रा","खरीदारों की संख्या","केवल विज्ञापन","केवल उपभोग"],a:0,d:"Easy"},
  {q:"यदि मांग बढ़े और आपूर्ति समान रहे तो सामान्यतः कीमत पर क्या प्रभाव पड़ता है?",o:["बढ़ सकती है","हमेशा शून्य हो जाती है","हमेशा घटती है","कोई बाजार नहीं रहता"],a:0,d:"Medium"},
  {q:"संतुलन कीमत किस स्थिति में बनती है?",o:["जब मांग और आपूर्ति बराबर हों","जब मांग शून्य हो","जब आपूर्ति शून्य हो","जब कोई खरीदार न हो"],a:0,d:"Medium"},
  {q:"किसी वस्तु की कीमत बढ़ने पर सामान्यतः उसकी मांग में क्या बदलाव आता है?",o:["मांग घटती है","मांग हमेशा बढ़ती है","मांग अनंत हो जाती है","कोई प्रभाव नहीं होता"],a:0,d:"Hard"},

  // Part 2, Chapter 1: Oceans and Life
  {q:"पृथ्वी की सतह का लगभग कितना भाग जल से ढका है?",o:["लगभग 30%","लगभग 50%","लगभग 71%","लगभग 90%"],a:2,d:"Easy"},
  {q:"समुद्र के पानी में घुले लवणों की मात्रा को क्या कहते हैं?",o:["लवणता","घनत्व","वाष्पीकरण","आर्द्रता"],a:0,d:"Easy"},
  {q:"समुद्र में ज्वार-भाटा मुख्यतः किसके गुरुत्वाकर्षण से प्रभावित होता है?",o:["चंद्रमा और सूर्य","केवल पर्वत","केवल बादल","केवल हवा"],a:0,d:"Medium"},
  {q:"महासागरीय धाराएँ क्या हैं?",o:["समुद्री जल की नियमित गतियाँ","समुद्र के नीचे की सड़कें","केवल समुद्री जीव","समुद्री चट्टानें"],a:0,d:"Medium"},
  {q:"प्रवाल भित्तियाँ सामान्यतः किस प्रकार के जल में विकसित होती हैं?",o:["गर्म, उथले और साफ जल में","बहुत ठंडे और गहरे जल में","मीठे जल की झीलों में","रेगिस्तान में"],a:0,d:"Medium"},
  {q:"महासागर जलवायु को किस प्रकार प्रभावित करते हैं?",o:["ताप और नमी के वितरण द्वारा","पृथ्वी का घूर्णन रोककर","सूर्य की रोशनी समाप्त करके","वायुमंडल हटाकर"],a:0,d:"Hard"},
  {q:"समुद्री पारिस्थितिकी तंत्र के लिए प्लवक क्यों महत्वपूर्ण हैं?",o:["वे खाद्य श्रृंखला का आधार बनते हैं","वे समुद्र का पानी सुखाते हैं","वे ज्वार रोकते हैं","वे चट्टानें बनाते हैं"],a:0,d:"Hard"},

  // Part 2, Chapter 2: Life on Earth
  {q:"पारिस्थितिकी तंत्र में किसका परस्पर संबंध होता है?",o:["जीवों और उनके पर्यावरण का","केवल इमारतों का","केवल मशीनों का","केवल सड़कों का"],a:0,d:"Easy"},
  {q:"खाद्य श्रृंखला में उत्पादक सामान्यतः कौन होते हैं?",o:["हरे पौधे","मांसाहारी जीव","अपघटक","परजीवी"],a:0,d:"Easy"},
  {q:"प्रकाश संश्लेषण में पौधे किस गैस का उपयोग करते हैं?",o:["ऑक्सीजन","कार्बन डाइऑक्साइड","नाइट्रोजन","हीलियम"],a:1,d:"Easy"},
  {q:"जैव विविधता का अर्थ क्या है?",o:["जीवन के विभिन्न रूपों की विविधता","केवल पेड़ों की संख्या","केवल मौसम में बदलाव","केवल मिट्टी के प्रकार"],a:0,d:"Medium"},
  {q:"अपघटक पारिस्थितिकी तंत्र में क्या कार्य करते हैं?",o:["मृत जैव पदार्थ को विघटित करते हैं","सूर्य का प्रकाश बनाते हैं","वर्षा रोकते हैं","मिट्टी को समाप्त करते हैं"],a:0,d:"Medium"},
  {q:"वनों की कटाई से किस पर नकारात्मक प्रभाव पड़ सकता है?",o:["जैव विविधता और जल चक्र","केवल चंद्रमा की गति","पृथ्वी का आकार","सूर्य का ताप"],a:0,d:"Hard"},

  // Part 2, Chapter 3: Resistance and Resilience (1000–1700 CE)
  {q:"इतिहास में प्रतिरोध का सामान्य अर्थ क्या है?",o:["किसी सत्ता या बदलाव का विरोध","किसी घटना को भूलना","केवल व्यापार करना","नई भाषा बनाना"],a:0,d:"Easy"},
  {q:"ऐतिहासिक स्रोतों का उपयोग किसलिए किया जाता है?",o:["अतीत को समझने के लिए","भविष्य निश्चित बताने के लिए","मौसम नियंत्रित करने के लिए","भूगोल मिटाने के लिए"],a:0,d:"Easy"},
  {q:"मध्यकालीन समाजों में स्थानीय समुदायों की भूमिका क्यों महत्वपूर्ण थी?",o:["स्थानीय जीवन और सत्ता के संबंधों में","केवल समुद्री धाराओं में","केवल आधुनिक उद्योगों में","केवल अंतरिक्ष यात्रा में"],a:0,d:"Medium"},
  {q:"ऐतिहासिक घटनाओं को समझते समय अनेक स्रोतों की तुलना क्यों करनी चाहिए?",o:["अधिक संतुलित समझ बनाने के लिए","तथ्यों को छिपाने के लिए","एक ही मत थोपने के लिए","सभी स्रोत हटाने के लिए"],a:0,d:"Hard"},
  {q:"सांस्कृतिक निरंतरता का क्या अर्थ है?",o:["समय के साथ कुछ परंपराओं का बने रहना","सभी परंपराओं का तुरंत समाप्त होना","केवल युद्ध होना","केवल शासन बदलना"],a:0,d:"Medium"},
  {q:"समाज की resilience का अर्थ किससे जुड़ा है?",o:["चुनौतियों के बाद अनुकूलन और फिर से उभरने की क्षमता","हर बदलाव से बचना","सभी संसाधन नष्ट करना","संपर्क समाप्त करना"],a:0,d:"Hard"},

  // Part 2, Chapter 4: Governance and Public Policy
  {q:"शासन का मुख्य उद्देश्य क्या है?",o:["सार्वजनिक व्यवस्था और सेवाओं का संचालन","केवल निजी लाभ","नागरिकों को अलग करना","सभी कानून हटाना"],a:0,d:"Easy"},
  {q:"सार्वजनिक नीति किससे संबंधित होती है?",o:["सार्वजनिक समस्याओं के समाधान हेतु सरकारी निर्णयों से","केवल निजी खरीदारी से","केवल खेल नियमों से","केवल पारिवारिक परंपराओं से"],a:0,d:"Easy"},
  {q:"नीति लागू करने का अर्थ क्या है?",o:["निर्णय को व्यवहार में लाना","केवल घोषणा करना","समस्या को अनदेखा करना","रिपोर्ट छिपाना"],a:0,d:"Medium"},
  {q:"लोक भागीदारी से नीति निर्माण को क्या लाभ होता है?",o:["लोगों की जरूरतें और अनुभव सामने आते हैं","सभी समस्याएँ तुरंत समाप्त हो जाती हैं","कानून की जरूरत खत्म हो जाती है","सरकार की जिम्मेदारी खत्म हो जाती है"],a:0,d:"Medium"},
  {q:"किसी सार्वजनिक योजना का मूल्यांकन क्यों किया जाता है?",o:["यह जानने के लिए कि उद्देश्य पूरे हुए या नहीं","योजना का नाम बदलने के लिए","लोगों की राय रोकने के लिए","खर्च छिपाने के लिए"],a:0,d:"Hard"},
  {q:"अच्छी सार्वजनिक नीति के लिए कौन-सी बात महत्वपूर्ण है?",o:["पारदर्शिता और जवाबदेही","गोपनीयता और पक्षपात","सूचना पर रोक","नागरिकों की अनदेखी"],a:0,d:"Hard"},
  {q:"नीति चक्र में समस्या की पहचान के बाद सामान्यतः क्या किया जाता है?",o:["समाधान के विकल्प तैयार करना","समस्या को छिपाना","योजना का मूल्यांकन पहले ही समाप्त करना","नागरिकों को हटाना"],a:0,d:"Hard"},

  // Part 2, Chapter 5: Managing Your Personal Finances
  {q:"बजट का अर्थ क्या है?",o:["आय और खर्च की योजना","केवल बैंक खाता","केवल उधार","केवल खरीदारी की सूची"],a:0,d:"Easy"},
  {q:"बचत किसे कहते हैं?",o:["आय का वह भाग जो खर्च नहीं किया जाता","कुल उधार","सभी खर्चों का योग","केवल कर"],a:0,d:"Easy"},
  {q:"जरूरत और इच्छा में क्या अंतर है?",o:["जरूरत आवश्यक होती है, इच्छा अतिरिक्त चाह हो सकती है","दोनों हमेशा समान हैं","इच्छा हमेशा जरूरी है","जरूरत का जीवन से संबंध नहीं"],a:0,d:"Medium"},
  {q:"बैंक में जमा धन पर मिलने वाली अतिरिक्त राशि क्या कहलाती है?",o:["ब्याज","किराया","जुर्माना","कर"],a:0,d:"Easy"},
  {q:"आपातकालीन बचत का उद्देश्य क्या है?",o:["अचानक आने वाले आवश्यक खर्चों में मदद","अनावश्यक खर्च बढ़ाना","आय छिपाना","कर्ज बढ़ाना"],a:0,d:"Medium"},
  {q:"वित्तीय योजना बनाते समय किस बात का ध्यान रखना चाहिए?",o:["आय, खर्च, बचत और लक्ष्य","केवल विज्ञापन","केवल दूसरों की खरीदारी","केवल इच्छाएँ"],a:0,d:"Hard"},

  // Part 2, Chapter 6: From Ideas to Startups
  {q:"Startup का सामान्य अर्थ क्या है?",o:["नया व्यवसाय या उद्यम शुरू करना","केवल सरकारी नौकरी","केवल परीक्षा देना","केवल सामान खरीदना"],a:0,d:"Easy"},
  {q:"उद्यमी किसे कहते हैं?",o:["जो नया व्यवसाय शुरू कर जोखिम उठाता है","जो केवल सामान उपयोग करता है","जो केवल कर जमा करता है","जो केवल नौकरी खोजता है"],a:0,d:"Easy"},
  {q:"व्यवसाय में नवाचार का अर्थ क्या है?",o:["नए विचार या बेहतर समाधान लाना","पुरानी समस्या को अनदेखा करना","ग्राहकों से संपर्क रोकना","उत्पादन हमेशा बंद करना"],a:0,d:"Medium"},
  {q:"बाजार अनुसंधान क्यों किया जाता है?",o:["ग्राहकों की जरूरत और मांग समझने के लिए","केवल लोगो बनाने के लिए","कर हटाने के लिए","प्रतिस्पर्धा छिपाने के लिए"],a:0,d:"Medium"},
  {q:"व्यवसाय योजना में क्या शामिल होना चाहिए?",o:["लक्ष्य, ग्राहक, लागत और आय का अनुमान","केवल व्यवसाय का नाम","केवल रंग और लोगो","केवल मालिक का परिचय"],a:0,d:"Hard"},
  {q:"किसी Startup की सफलता के लिए ग्राहक प्रतिक्रिया क्यों उपयोगी है?",o:["उत्पाद या सेवा में सुधार करने के लिए","ग्राहकों को अनदेखा करने के लिए","कीमत हमेशा बढ़ाने के लिए","व्यवसाय बंद करने के लिए"],a:0,d:"Hard"}

    // Additional questions to bring this bank to 100.
    {q:"Which institution makes laws at the national level in India?",o:["Parliament","Supreme Court","Election Commission","Reserve Bank"],a:0,d:"Easy"},
    {q:"The Preamble begins with which words?",o:["We, the people of India","The President declares","The Parliament decides","India is a monarchy"],a:0,d:"Easy"},
    {q:"Which of these is a Fundamental Right?",o:["Right to Equality","Right to own unlimited land","Right to avoid all taxes","Right to ignore laws"],a:0,d:"Medium"},
    {q:"What is the main purpose of elections in a democracy?",o:["To choose representatives","To appoint judges directly","To end public debate","To remove the Constitution"],a:0,d:"Easy"},
],
  "Class 9|Hindi": [
  // 1-15 संज्ञा
  {q:"'राम विद्यालय गया।' में राम कौन-सी संज्ञा है?",o:["जातिवाचक","व्यक्तिवाचक","भाववाचक","समूहवाचक"],a:1,d:"Easy"},
  {q:"'ईमानदारी' किस प्रकार की संज्ञा है?",o:["व्यक्तिवाचक","जातिवाचक","भाववाचक","द्रव्यवाचक"],a:2,d:"Easy"},
  {q:"'सेना' किस प्रकार की संज्ञा है?",o:["व्यक्तिवाचक","समूहवाचक","भाववाचक","जातिवाचक"],a:1,d:"Easy"},
  {q:"'गंगा' किस प्रकार की संज्ञा है?",o:["जातिवाचक","भाववाचक","व्यक्तिवाचक","समूहवाचक"],a:2,d:"Easy"},
  {q:"'बचपन' किस प्रकार की संज्ञा है?",o:["व्यक्तिवाचक","भाववाचक","जातिवाचक","समूहवाचक"],a:1,d:"Easy"},
  {q:"'लड़का' किस प्रकार की संज्ञा है?",o:["व्यक्तिवाचक","जातिवाचक","भाववाचक","समूहवाचक"],a:1,d:"Easy"},
  {q:"'सोना' (धातु) किस प्रकार की संज्ञा है?",o:["भाववाचक","समूहवाचक","द्रव्यवाचक","व्यक्तिवाचक"],a:2,d:"Medium"},
  {q:"'झुंड' किस प्रकार की संज्ञा है?",o:["व्यक्तिवाचक","समूहवाचक","भाववाचक","जातिवाचक"],a:1,d:"Easy"},
  {q:"'मिठास' किस प्रकार की संज्ञा है?",o:["जातिवाचक","व्यक्तिवाचक","भाववाचक","समूहवाचक"],a:2,d:"Easy"},
  {q:"'हिमालय' किस प्रकार की संज्ञा है?",o:["जातिवाचक","व्यक्तिवाचक","भाववाचक","द्रव्यवाचक"],a:1,d:"Easy"},
  {q:"'पुस्तक' किस प्रकार की संज्ञा है?",o:["व्यक्तिवाचक","जातिवाचक","भाववाचक","समूहवाचक"],a:1,d:"Easy"},
  {q:"'गरीबी' किस प्रकार की संज्ञा है?",o:["जातिवाचक","व्यक्तिवाचक","भाववाचक","समूहवाचक"],a:2,d:"Easy"},
  {q:"'कक्षा' (विद्यार्थियों के समूह के अर्थ में) किस संज्ञा का उदाहरण है?",o:["व्यक्तिवाचक","भाववाचक","समूहवाचक","द्रव्यवाचक"],a:2,d:"Medium"},
  {q:"'भारत' किस प्रकार की संज्ञा है?",o:["जातिवाचक","व्यक्तिवाचक","भाववाचक","समूहवाचक"],a:1,d:"Easy"},
  {q:"'दूध' किस प्रकार की संज्ञा है?",o:["भाववाचक","व्यक्तिवाचक","द्रव्यवाचक","समूहवाचक"],a:2,d:"Medium"},

  // 16-30 सर्वनाम
  {q:"'वह खेल रहा है।' में 'वह' कौन-सा सर्वनाम है?",o:["निजवाचक","पुरुषवाचक","प्रश्नवाचक","संबंधवाचक"],a:1,d:"Easy"},
  {q:"'कौन आया है?' में कौन-सा सर्वनाम है?",o:["निश्चयवाचक","संबंधवाचक","प्रश्नवाचक","निजवाचक"],a:2,d:"Easy"},
  {q:"'मैं अपना काम स्वयं करूँगा।' में 'स्वयं' कौन-सा सर्वनाम है?",o:["निजवाचक","पुरुषवाचक","अनिश्चयवाचक","प्रश्नवाचक"],a:0,d:"Medium"},
  {q:"'कोई बाहर खड़ा है।' में 'कोई' कौन-सा सर्वनाम है?",o:["निश्चयवाचक","अनिश्चयवाचक","संबंधवाचक","पुरुषवाचक"],a:1,d:"Medium"},
  {q:"'यह मेरी पुस्तक है।' में 'यह' कौन-सा सर्वनाम है?",o:["प्रश्नवाचक","निजवाचक","निश्चयवाचक","अनिश्चयवाचक"],a:2,d:"Medium"},
  {q:"'जो मेहनत करेगा, वह सफल होगा।' में 'जो' कौन-सा सर्वनाम है?",o:["प्रश्नवाचक","संबंधवाचक","निजवाचक","अनिश्चयवाचक"],a:1,d:"Medium"},
  {q:"'तुम कहाँ जा रहे हो?' में 'तुम' कौन-सा सर्वनाम है?",o:["पुरुषवाचक","निजवाचक","प्रश्नवाचक","संबंधवाचक"],a:0,d:"Easy"},
  {q:"'कुछ लोग आए।' में 'कुछ' कौन-सा सर्वनाम है?",o:["निश्चयवाचक","अनिश्चयवाचक","निजवाचक","पुरुषवाचक"],a:1,d:"Medium"},
  {q:"'आप' किस पुरुष का सर्वनाम है?",o:["प्रथम पुरुष","मध्यम पुरुष","अन्य पुरुष","इनमें से कोई नहीं"],a:1,d:"Easy"},
  {q:"'हम' किस पुरुष का सर्वनाम है?",o:["प्रथम पुरुष","मध्यम पुरुष","अन्य पुरुष","निजवाचक"],a:0,d:"Easy"},
  {q:"'वह' किस पुरुष का सर्वनाम है?",o:["प्रथम पुरुष","मध्यम पुरुष","अन्य पुरुष","निजवाचक"],a:2,d:"Easy"},
  {q:"'अपने आप' किस प्रकार के सर्वनाम का उदाहरण है?",o:["प्रश्नवाचक","निजवाचक","संबंधवाचक","अनिश्चयवाचक"],a:1,d:"Medium"},
  {q:"'किसने दरवाजा खोला?' में 'किसने' कौन-सा सर्वनाम है?",o:["निश्चयवाचक","निजवाचक","प्रश्नवाचक","संबंधवाचक"],a:2,d:"Easy"},
  {q:"'जिसकी लाठी उसकी भैंस।' में 'जिसकी' कौन-सा सर्वनाम है?",o:["संबंधवाचक","प्रश्नवाचक","निजवाचक","अनिश्चयवाचक"],a:0,d:"Medium"},
  {q:"'यह वही है जिसे तुम खोज रहे थे।' में 'जिसे' कौन-सा सर्वनाम है?",o:["प्रश्नवाचक","संबंधवाचक","निजवाचक","पुरुषवाचक"],a:1,d:"Medium"},

  // 31-45 विशेषण
  {q:"'सुंदर फूल खिला।' में सुंदर कौन-सा विशेषण है?",o:["संख्यावाचक","परिमाणवाचक","गुणवाचक","सार्वनामिक"],a:2,d:"Easy"},
  {q:"'चार विद्यार्थी आए।' में चार कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:1,d:"Easy"},
  {q:"'थोड़ा पानी दो।' में थोड़ा कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:2,d:"Medium"},
  {q:"'यह पुस्तक मेरी है।' में यह कौन-सा विशेषण है?",o:["गुणवाचक","सार्वनामिक","परिमाणवाचक","संख्यावाचक"],a:1,d:"Medium"},
  {q:"'लाल फूल' में लाल कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:0,d:"Easy"},
  {q:"'दो आम' में दो कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:1,d:"Easy"},
  {q:"'बहुत दूध' में बहुत कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:2,d:"Medium"},
  {q:"'मेहनती छात्र' में मेहनती कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:0,d:"Easy"},
  {q:"'पहला स्थान' में पहला कौन-सा विशेषण है?",o:["गुणवाचक","क्रमवाचक संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:1,d:"Medium"},
  {q:"'कुछ विद्यार्थी' में कुछ कौन-सा विशेषण है?",o:["गुणवाचक","निश्चित संख्यावाचक","अनिश्चित संख्यावाचक","परिमाणवाचक"],a:2,d:"Medium"},
  {q:"'नीला आसमान' में नीला कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:0,d:"Easy"},
  {q:"'पाँच किलो चावल' में पाँच कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:1,d:"Medium"},
  {q:"'इतना काम' में इतना कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:2,d:"Medium"},
  {q:"'कौन विद्यार्थी आया?' में कौन शब्द क्या है?",o:["गुणवाचक विशेषण","प्रश्नवाचक सार्वनामिक विशेषण","संख्यावाचक","परिमाणवाचक"],a:1,d:"Medium"},
  {q:"'अच्छा लड़का' में अच्छा कौन-सा विशेषण है?",o:["गुणवाचक","संख्यावाचक","परिमाणवाचक","सार्वनामिक"],a:0,d:"Easy"},

  // 46-60 क्रिया और क्रिया-विशेषण
  {q:"'बच्चा दौड़ता है।' में मुख्य क्रिया कौन-सी है?",o:["बच्चा","दौड़ता","है","बच्चा दौड़ता"],a:1,d:"Easy"},
  {q:"'सीता धीरे चलती है।' में धीरे कौन-सा शब्द है?",o:["संज्ञा","सर्वनाम","क्रिया-विशेषण","विशेषण"],a:2,d:"Medium"},
  {q:"'वह कल आएगा।' में क्रिया का कौन-सा काल है?",o:["वर्तमान","भूतकाल","भविष्यत्","इनमें से कोई नहीं"],a:2,d:"Easy"},
  {q:"'मोहन सो रहा है।' में क्रिया क्या है?",o:["मोहन","सो रहा है","सो","रहा"],a:1,d:"Easy"},
  {q:"'बच्चे हँस रहे हैं।' में क्रिया किस प्रकार की है?",o:["सकर्मक","अकर्मक","प्रेरणार्थक","संयुक्त संज्ञा"],a:1,d:"Medium"},
  {q:"'राम पुस्तक पढ़ता है।' में क्रिया किस प्रकार की है?",o:["अकर्मक","सकर्मक","नामधातु","विशेषण"],a:1,d:"Medium"},
  {q:"'वह बहुत तेज दौड़ा।' में तेज कौन-सा शब्द है?",o:["संज्ञा","विशेषण","क्रिया-विशेषण","सर्वनाम"],a:2,d:"Medium"},
  {q:"'आज वर्षा हुई।' में क्रिया का काल कौन-सा है?",o:["वर्तमान","भूतकाल","भविष्यत्","आज्ञार्थ"],a:1,d:"Easy"},
  {q:"'मैं पढ़ रहा हूँ।' में क्रिया का काल कौन-सा है?",o:["भूतकाल","वर्तमान काल","भविष्यत्","संदिग्ध"],a:1,d:"Easy"},
  {q:"'वे कल आएँगे।' में क्रिया का काल कौन-सा है?",o:["भूतकाल","वर्तमान","भविष्यत्","पूर्ण भूत"],a:2,d:"Easy"},
  {q:"'गीता खाना बनाती है।' में कर्म कौन है?",o:["गीता","खाना","बनाती","है"],a:1,d:"Medium"},
  {q:"'वह अचानक गिर पड़ा।' में अचानक क्या है?",o:["विशेषण","क्रिया-विशेषण","संज्ञा","सर्वनाम"],a:1,d:"Medium"},
  {q:"'पक्षी उड़ते हैं।' में क्रिया कैसी है?",o:["सकर्मक","अकर्मक","प्रेरणार्थक","संयुक्त"],a:1,d:"Easy"},
  {q:"'माँ ने बच्चे को सुलाया।' में क्रिया किस प्रकार की है?",o:["अकर्मक","प्रेरणार्थक","विशेषण","संज्ञा"],a:1,d:"Hard"},
  {q:"'वह रोज पढ़ता है।' में रोज क्या है?",o:["संज्ञा","क्रिया-विशेषण","विशेषण","सर्वनाम"],a:1,d:"Medium"},

  // 61-70 लिंग, वचन, कारक
  {q:"'लड़का' का स्त्रीलिंग क्या है?",o:["लड़की","बच्ची","नारी","महिला"],a:0,d:"Easy"},
  {q:"'राजा' का स्त्रीलिंग क्या है?",o:["रानी","राजकुमारी","महिला","महारानी"],a:0,d:"Easy"},
  {q:"'पुस्तकें' किस वचन में है?",o:["एकवचन","बहुवचन","द्विवचन","इनमें से कोई नहीं"],a:1,d:"Easy"},
  {q:"'बालक' का बहुवचन क्या है?",o:["बालिका","बालकों","बालकें","बालक का"],a:1,d:"Medium"},
  {q:"'राम ने खाना खाया।' में 'ने' कौन-सा कारक चिह्न है?",o:["कर्म","करण","कर्ता","सम्प्रदान"],a:2,d:"Medium"},
  {q:"'मोहन को पुस्तक दी।' में 'को' किस कारक का चिह्न है?",o:["कर्ता","कर्म","सम्प्रदान","अपादान"],a:2,d:"Medium"},
  {q:"'पेड़ से फल गिरा।' में 'से' कौन-सा कारक है?",o:["करण","अपादान","सम्प्रदान","संबंध"],a:1,d:"Medium"},
  {q:"'राम की पुस्तक' में 'की' कौन-सा कारक चिह्न है?",o:["कर्ता","कर्म","संबंध","अधिकरण"],a:2,d:"Easy"},
  {q:"'घर में बच्चा है।' में 'में' कौन-सा कारक है?",o:["करण","अपादान","अधिकरण","सम्प्रदान"],a:2,d:"Medium"},
  {q:"'हे भगवान!' में कौन-सा कारक है?",o:["कर्ता","कर्म","संबोधन","करण"],a:2,d:"Easy"},

  // 71-80 संधि और समास
  {q:"'विद्यालय' का सही संधि-विच्छेद क्या है?",o:["विद्या + आलय","विद + यालय","विद्या + लय","वि + द्यालय"],a:0,d:"Medium"},
  {q:"'महेश' का संधि-विच्छेद क्या है?",o:["महा + ईश","महि + ईश","मह + ईश","महा + इश"],a:0,d:"Medium"},
  {q:"'देवेंद्र' का संधि-विच्छेद क्या है?",o:["देव + इंद्र","देवा + इंद्र","देव + एंद्र","दे + वेंद्र"],a:0,d:"Medium"},
  {q:"'राजपुत्र' में कौन-सा समास है?",o:["द्वंद्व","बहुव्रीहि","तत्पुरुष","अव्ययीभाव"],a:2,d:"Medium"},
  {q:"'नीलकंठ' (नीला है कंठ जिसका) में कौन-सा समास है?",o:["द्वंद्व","बहुव्रीहि","कर्मधारय","अव्ययीभाव"],a:1,d:"Hard"},
  {q:"'माता-पिता' में कौन-सा समास है?",o:["तत्पुरुष","द्वंद्व","बहुव्रीहि","कर्मधारय"],a:1,d:"Easy"},
  {q:"'प्रतिदिन' में कौन-सा समास है?",o:["द्वंद्व","तत्पुरुष","अव्ययीभाव","बहुव्रीहि"],a:2,d:"Medium"},
  {q:"'चंद्रमुख' (चंद्रमा जैसा मुख) में कौन-सा समास है?",o:["कर्मधारय","द्वंद्व","बहुव्रीहि","अव्ययीभाव"],a:0,d:"Medium"},
  {q:"'राजमहल' का सही विग्रह क्या है?",o:["राजा और महल","राजा का महल","राजा जैसा महल","महल में राजा"],a:1,d:"Medium"},
  {q:"'दिन-रात' में कौन-सा समास है?",o:["तत्पुरुष","द्वंद्व","कर्मधारय","बहुव्रीहि"],a:1,d:"Easy"},

  // 81-90 उपसर्ग, प्रत्यय और शब्द ज्ञान
  {q:"'असफल' शब्द में उपसर्ग कौन-सा है?",o:["अ","स","फल","अस"],a:0,d:"Easy"},
  {q:"'सुंदरता' शब्द में प्रत्यय कौन-सा है?",o:["सु","दर","ता","रता"],a:2,d:"Medium"},
  {q:"'अनुशासन' में उपसर्ग कौन-सा है?",o:["अनु","शासन","अन","आ"],a:0,d:"Medium"},
  {q:"'दुर्गुण' में उपसर्ग कौन-सा है?",o:["गुण","दुर्","दु","दुर्ग"],a:1,d:"Medium"},
  {q:"'पढ़ाई' शब्द में प्रत्यय कौन-सा है?",o:["पढ़","आई","ढ़","प"],a:1,d:"Medium"},
  {q:"'जल' का पर्यायवाची क्या है?",o:["अग्नि","नीर","आकाश","पवन"],a:1,d:"Easy"},
  {q:"'उन्नति' का विलोम क्या है?",o:["विकास","प्रगति","अवनति","सफलता"],a:2,d:"Easy"},
  {q:"'जो कभी न मरे' के लिए एक शब्द क्या है?",o:["अजर","अमर","अटल","अज्ञात"],a:1,d:"Medium"},
  {q:"'सूर्य' का पर्यायवाची कौन-सा है?",o:["चंद्र","रवि","पवन","जल"],a:1,d:"Easy"},
  {q:"'दिन' का विलोम क्या है?",o:["सुबह","रात","दोपहर","सूर्य"],a:1,d:"Easy"},

  // 91-105 मुहावरे, वाक्य और विराम चिह्न
  {q:"'नाक कटना' मुहावरे का अर्थ क्या है?",o:["चोट लगना","अपमान होना","बीमार होना","खुश होना"],a:1,d:"Medium"},
  {q:"'आँखों का तारा' मुहावरे का अर्थ क्या है?",o:["दुश्मन","बहुत प्रिय","बहुत दूर","अजनबी"],a:1,d:"Medium"},
  {q:"'हाथ-पाँव फूलना' का अर्थ क्या है?",o:["खुश होना","घबरा जाना","भागना","थकना"],a:1,d:"Medium"},
  {q:"'दाँत खट्टे करना' का अर्थ क्या है?",o:["खाना खाना","पराजित करना","हँसना","डरना"],a:1,d:"Medium"},
  {q:"'नौ दो ग्यारह होना' का अर्थ क्या है?",o:["गिनती करना","भाग जाना","सो जाना","काम करना"],a:1,d:"Medium"},
  {q:"'एकता में बल है' किस प्रकार की लोकोक्ति है?",o:["प्रश्न","लोकोक्ति","मुहावरा","संधि"],a:1,d:"Easy"},
  {q:"'जहाँ चाह वहाँ राह' का अर्थ क्या है?",o:["रास्ता खोना","इच्छा से उपाय मिलना","रुक जाना","हार मानना"],a:1,d:"Medium"},
  {q:"'क्या तुम स्कूल जाओगे?' कौन-सा वाक्य है?",o:["विधानवाचक","प्रश्नवाचक","आज्ञावाचक","विस्मयादिबोधक"],a:1,d:"Easy"},
  {q:"'कृपया बैठ जाइए।' कौन-सा वाक्य है?",o:["प्रश्नवाचक","विधानवाचक","आज्ञावाचक/विनयवाचक","विस्मयादिबोधक"],a:2,d:"Medium"},
  {q:"'वाह! कितना सुंदर दृश्य है।' कौन-सा वाक्य है?",o:["प्रश्नवाचक","आज्ञावाचक","विस्मयादिबोधक","निषेधवाचक"],a:2,d:"Easy"},
  {q:"'मैं स्कूल जाता हूँ।' कौन-सा वाक्य है?",o:["प्रश्नवाचक","विधानवाचक","आज्ञावाचक","विस्मयादिबोधक"],a:1,d:"Easy"},
  {q:"वाक्य के अंत में सामान्यतः कौन-सा विराम चिह्न लगाया जाता है?",o:["अल्पविराम","पूर्ण विराम","प्रश्न चिह्न","उद्धरण"],a:1,d:"Easy"},
  {q:"प्रश्न पूछने वाले वाक्य के अंत में कौन-सा चिह्न लगाया जाता है?",o:["।","!","?",";"],a:2,d:"Easy"},
  {q:"'राम, श्याम और मोहन आए।' में अल्पविराम का प्रयोग किसलिए हुआ है?",o:["प्रश्न के लिए","सूची में अलगाव के लिए","आश्चर्य के लिए","वाक्य समाप्त करने के लिए"],a:1,d:"Easy"},
  {q:"'अरे! तुम यहाँ कैसे?' में अरे के बाद कौन-सा विराम चिह्न है?",o:["पूर्ण विराम","अल्पविराम","विस्मयादिबोधक","प्रश्न चिह्न"],a:2,d:"Medium"}
],
 

  
"Class 9|Mathematics": [

  // NUMBER SYSTEMS
  {q:"Which of the following is an irrational number?",o:["2/3","√2","0.5","-4"],a:1,d:"Easy"},
  {q:"The decimal expansion of 1/8 is:",o:["0.125","0.25","0.375","0.5"],a:0,d:"Easy"},
  {q:"Which number lies between 2 and 3?",o:["√3","√5","√10","√2"],a:1,d:"Medium"},
  {q:"The value of √49 is:",o:["6","7","8","9"],a:1,d:"Easy"},
  {q:"Which of these is a rational number?",o:["√2","π","0.75","√7"],a:2,d:"Easy"},
  {q:"The decimal expansion of 13/125 is:",o:["0.104","0.14","1.04","0.0104"],a:0,d:"Medium"},
  {q:"What is the value of (√3)²?",o:["√3","3","9","6"],a:1,d:"Easy"},
  {q:"Which is the smallest number?",o:["√2","1.5","1.3","√3"],a:2,d:"Medium"},
  {q:"The rationalising factor of √5 is:",o:["√5","5","1/√5","2√5"],a:0,d:"Medium"},
  {q:"Between any two distinct rational numbers, there are:",o:["No rational numbers","Exactly one","Infinitely many","Only two"],a:2,d:"Hard"},

  // POLYNOMIALS
  {q:"What is the degree of 5x³ + 2x² - 7?",o:["1","2","3","5"],a:2,d:"Easy"},
  {q:"The coefficient of x in 4x² - 3x + 8 is:",o:["4","-3","8","3"],a:1,d:"Easy"},
  {q:"Which of these is a polynomial?",o:["1/x + 2","x² + 3x + 1","√x + 1","x⁻² + 4"],a:1,d:"Medium"},
  {q:"The value of p(x)=x²+2x+1 at x=1 is:",o:["2","3","4","5"],a:2,d:"Easy"},
  {q:"A polynomial of degree zero is called:",o:["Linear","Quadratic","Constant","Cubic"],a:2,d:"Easy"},
  {q:"The zero of polynomial x-5 is:",o:["0","5","-5","1"],a:1,d:"Easy"},
  {q:"The degree of the zero polynomial is:",o:["0","1","Not defined","2"],a:2,d:"Hard"},
  {q:"If p(x)=x²-4, then p(2) is:",o:["0","2","4","8"],a:0,d:"Medium"},
  {q:"The identity (a+b)² is:",o:["a²+b²","a²+2ab+b²","a²-2ab+b²","a²-b²"],a:1,d:"Easy"},
  {q:"The factorisation of x²-9 is:",o:["(x-9)(x+1)","(x-3)(x+3)","(x-3)²","(x+9)(x-1)"],a:1,d:"Medium"},

  // COORDINATE GEOMETRY
  {q:"The horizontal axis is called:",o:["Y-axis","X-axis","Origin","Quadrant"],a:1,d:"Easy"},
  {q:"The vertical axis is called:",o:["X-axis","Y-axis","Origin","Abscissa"],a:1,d:"Easy"},
  {q:"The point where the two axes meet is called:",o:["Quadrant","Origin","Coordinate","Vertex"],a:1,d:"Easy"},
  {q:"The coordinates of the origin are:",o:["(1,1)","(0,1)","(1,0)","(0,0)"],a:3,d:"Easy"},
  {q:"The point (3,4) lies in which quadrant?",o:["I","II","III","IV"],a:0,d:"Easy"},
  {q:"The point (-2,5) lies in which quadrant?",o:["I","II","III","IV"],a:1,d:"Medium"},
  {q:"The x-coordinate of a point is called:",o:["Ordinate","Abscissa","Origin","Axis"],a:1,d:"Medium"},
  {q:"A point on the X-axis has its:",o:["x-coordinate zero","y-coordinate zero","both coordinates zero","coordinates equal"],a:1,d:"Medium"},
  {q:"The point (-4,-3) lies in:",o:["I quadrant","II quadrant","III quadrant","IV quadrant"],a:2,d:"Medium"},
  {q:"Which point lies on the positive Y-axis?",o:["(5,0)","(0,5)","(-5,0)","(0,-5)"],a:1,d:"Easy"},

  // LINEAR EQUATIONS IN TWO VARIABLES
  {q:"A linear equation in two variables has:",o:["No solution always","One variable","Two variables","Three variables"],a:2,d:"Easy"},
  {q:"Which is a linear equation in two variables?",o:["x²+y=5","x+y=7","xy=4","x²+y²=9"],a:1,d:"Easy"},
  {q:"The graph of a linear equation in two variables is a:",o:["Circle","Straight line","Triangle","Curve always"],a:1,d:"Easy"},
  {q:"Which ordered pair satisfies x+y=5?",o:["(2,3)","(1,1)","(5,5)","(0,0)"],a:0,d:"Easy"},
  {q:"If x=2 in x+y=7, then y is:",o:["3","4","5","6"],a:2,d:"Easy"},
  {q:"The equation x=0 represents:",o:["X-axis","Y-axis","Origin only","A line parallel to Y-axis"],a:1,d:"Medium"},
  {q:"The equation y=0 represents:",o:["X-axis","Y-axis","A circle","A vertical line"],a:0,d:"Medium"},
  {q:"How many solutions does x+y=4 have?",o:["One","Two","Three","Infinitely many"],a:3,d:"Medium"},
  {q:"Which point lies on 2x+y=6?",o:["(1,2)","(2,2)","(3,3)","(0,2)"],a:1,d:"Hard"},
  {q:"The graph of x=3 is a line:",o:["Parallel to X-axis","Parallel to Y-axis","Through origin","Slanting"],a:1,d:"Hard"},

  // INTRODUCTION TO EUCLID'S GEOMETRY
  {q:"Who is known as the Father of Geometry?",o:["Newton","Euclid","Pythagoras","Archimedes"],a:1,d:"Easy"},
  {q:"A statement accepted without proof is called:",o:["Theorem","Axiom","Corollary","Construction"],a:1,d:"Easy"},
  {q:"A point has:",o:["Length only","Breadth only","No dimensions","Length and breadth"],a:2,d:"Medium"},
  {q:"A line has:",o:["Length only","Breadth only","Area","Volume"],a:0,d:"Easy"},
  {q:"Through two distinct points, how many straight lines can be drawn?",o:["None","One","Two","Infinite"],a:1,d:"Medium"},

  // LINES AND ANGLES
  {q:"An angle of 90° is called:",o:["Acute","Obtuse","Right","Straight"],a:2,d:"Easy"},
  {q:"An angle less than 90° is:",o:["Acute","Obtuse","Reflex","Straight"],a:0,d:"Easy"},
  {q:"The sum of angles on a straight line is:",o:["90°","180°","270°","360°"],a:1,d:"Easy"},
  {q:"The sum of angles around a point is:",o:["90°","180°","270°","360°"],a:3,d:"Easy"},
  {q:"Vertically opposite angles are:",o:["Unequal","Equal","Supplementary always","Complementary"],a:1,d:"Easy"},
  {q:"If one angle of a linear pair is 110°, the other is:",o:["60°","70°","80°","90°"],a:1,d:"Medium"},
  {q:"If two parallel lines are cut by a transversal, corresponding angles are:",o:["Equal","Unequal","Always 90°","Supplementary"],a:0,d:"Medium"},
  {q:"If alternate interior angles are equal, the two lines are:",o:["Perpendicular","Parallel","Intersecting only","Curved"],a:1,d:"Hard"},
  {q:"An angle of 145° is:",o:["Acute","Right","Obtuse","Straight"],a:2,d:"Easy"},
  {q:"If two complementary angles are equal, each angle is:",o:["30°","45°","60°","90°"],a:1,d:"Medium"},

  // TRIANGLES
  {q:"The sum of the three angles of a triangle is:",o:["90°","180°","270°","360°"],a:1,d:"Easy"},
  {q:"A triangle with all sides equal is:",o:["Scalene","Isosceles","Equilateral","Right-angled"],a:2,d:"Easy"},
  {q:"A triangle with two equal sides is:",o:["Scalene","Isosceles","Equilateral","Obtuse"],a:1,d:"Easy"},
  {q:"In an equilateral triangle, each angle is:",o:["45°","60°","90°","120°"],a:1,d:"Easy"},
  {q:"The longest side of a right-angled triangle is called:",o:["Base","Altitude","Hypotenuse","Median"],a:2,d:"Easy"},
  {q:"Which congruence rule uses three corresponding sides?",o:["ASA","SAS","SSS","RHS"],a:2,d:"Medium"},
  {q:"If two angles of a triangle are 50° and 60°, the third is:",o:["60°","70°","80°","90°"],a:1,d:"Medium"},
  {q:"An exterior angle of a triangle equals:",o:["Sum of two opposite interior angles","One interior angle","180° always","90° always"],a:0,d:"Hard"},
  {q:"Which condition is used for right-triangle congruence?",o:["AAA","RHS","SSA only","AAA and RHS"],a:1,d:"Medium"},
  {q:"In an isosceles triangle, angles opposite equal sides are:",o:["Unequal","Equal","Right angles always","Supplementary"],a:1,d:"Medium"},

  // QUADRILATERALS
  {q:"The sum of the interior angles of a quadrilateral is:",o:["180°","270°","360°","540°"],a:2,d:"Easy"},
  {q:"A quadrilateral with both pairs of opposite sides parallel is:",o:["Trapezium","Parallelogram","Kite","Triangle"],a:1,d:"Easy"},
  {q:"The diagonals of a rectangle are:",o:["Unequal","Equal","Perpendicular always","Parallel"],a:1,d:"Medium"},
  {q:"The diagonals of a rhombus are:",o:["Equal always","Perpendicular bisectors","Parallel","Never intersect"],a:1,d:"Medium"},
  {q:"Each angle of a rectangle is:",o:["45°","60°","90°","120°"],a:2,d:"Easy"},
  {q:"A square has:",o:["Only equal sides","Only equal angles","Equal sides and equal angles","No parallel sides"],a:2,d:"Easy"},
  {q:"The opposite sides of a parallelogram are:",o:["Unequal","Equal and parallel","Perpendicular","Curved"],a:1,d:"Medium"},
  {q:"The diagonals of a parallelogram:",o:["Bisect each other","Are always equal","Are always perpendicular","Do not meet"],a:0,d:"Medium"},
  {q:"How many diagonals does a quadrilateral have?",o:["1","2","3","4"],a:1,d:"Easy"},
  {q:"A quadrilateral with exactly one pair of parallel sides is commonly called:",o:["Rhombus","Trapezium","Rectangle","Square"],a:1,d:"Medium"},

  // CIRCLES
  {q:"The fixed point inside a circle is called:",o:["Chord","Centre","Tangent","Arc"],a:1,d:"Easy"},
  {q:"A line segment joining the centre to the circle is:",o:["Chord","Diameter","Radius","Tangent"],a:2,d:"Easy"},
  {q:"The longest chord of a circle is:",o:["Radius","Diameter","Arc","Tangent"],a:1,d:"Easy"},
  {q:"A chord passing through the centre is called:",o:["Radius","Diameter","Sector","Segment"],a:1,d:"Easy"},
  {q:"Equal chords of a circle are:",o:["Unequal from centre","Equidistant from centre","Always diameters","Parallel"],a:1,d:"Medium"},
  {q:"The perpendicular from the centre to a chord:",o:["Doubles it","Bisects it","Makes it longer","Does not affect it"],a:1,d:"Medium"},
  {q:"The angle in a semicircle is:",o:["45°","60°","90°","180°"],a:2,d:"Medium"},
  {q:"A line touching a circle at exactly one point is:",o:["Secant","Tangent","Chord","Diameter"],a:1,d:"Easy"},
  {q:"The perpendicular distance from the centre to a chord is 5 cm. The chord is bisected at:",o:["Its midpoint","Its endpoint","The centre","Outside the circle"],a:0,d:"Hard"},
  {q:"Equal chords subtend angles at the centre that are:",o:["Unequal","Equal","Always 90°","Always 180°"],a:1,d:"Medium"},

  // HERON'S FORMULA AND MENSURATION
  {q:"The area of a rectangle is:",o:["Length + Breadth","2(l+b)","Length × Breadth","Length / Breadth"],a:2,d:"Easy"},
  {q:"The area of a triangle is:",o:["Base × Height","½ × Base × Height","2 × Base × Height","Base + Height"],a:1,d:"Easy"},
  {q:"The area of a square of side 5 cm is:",o:["10 cm²","20 cm²","25 cm²","30 cm²"],a:2,d:"Easy"},
  {q:"The perimeter of a square of side 6 cm is:",o:["12 cm","18 cm","24 cm","36 cm"],a:2,d:"Easy"},
  {q:"The volume of a cube of side 3 cm is:",o:["9 cm³","18 cm³","27 cm³","36 cm³"],a:2,d:"Medium"},
  {q:"The curved surface area of a cylinder is:",o:["πr²h","2πrh","2πr²","πrl"],a:1,d:"Medium"},
  {q:"The volume of a cuboid is:",o:["l+b+h","2(lb+bh+hl)","l×b×h","l×b"],a:2,d:"Easy"},
  {q:"Heron's formula uses which quantity?",o:["Semi-perimeter","Diameter","Radius","Height only"],a:0,d:"Medium"},
  {q:"The semi-perimeter of a triangle with sides 3, 4 and 5 cm is:",o:["5 cm","6 cm","7 cm","12 cm"],a:1,d:"Medium"},
  {q:"The area of a triangle with sides 3, 4 and 5 cm is:",o:["5 cm²","6 cm²","8 cm²","10 cm²"],a:1,d:"Hard"},

  // STATISTICS AND PROBABILITY
  {q:"The average of observations is called:",o:["Mode","Mean","Range","Median"],a:1,d:"Easy"},
  {q:"The middle observation in an arranged data set is:",o:["Mean","Mode","Median","Range"],a:2,d:"Easy"},
  {q:"The observation occurring most frequently is:",o:["Mean","Median","Mode","Range"],a:2,d:"Easy"},
  {q:"The range of 2, 5, 8, 10 is:",o:["5","6","8","10"],a:2,d:"Medium"},
  {q:"The mean of 2, 4, 6 and 8 is:",o:["4","5","6","7"],a:1,d:"Easy"},
  {q:"The probability of an impossible event is:",o:["0","1","1/2","2"],a:0,d:"Easy"},
  {q:"The probability of a sure event is:",o:["0","1","1/2","-1"],a:1,d:"Easy"},
  {q:"A coin is tossed once. The probability of getting heads is:",o:["0","1/4","1/2","1"],a:2,d:"Easy"},
  {q:"A die is thrown once. The probability of getting 6 is:",o:["1/2","1/3","1/6","1/5"],a:2,d:"Medium"},
  {q:"The sum of probabilities of all elementary outcomes is:",o:["0","1/2","1","2"],a:2,d:"Hard"}
],




};

// Additional class-wise question banks (Classes 6, 7, 8 and 10).
// Each fact is tested through four differently worded question styles.
(function addClassQuestionBanks(){
  const facts = {
    Science: [
      ["Cell","The basic structural and functional unit of life","cell","tissue","organ","organism"],
      ["Nucleus","The cell organelle that controls most cell activities","nucleus","ribosome","vacuole","cell wall"],
      ["Chlorophyll","The green pigment that absorbs light for photosynthesis","chlorophyll","haemoglobin","starch","cellulose"],
      ["Photosynthesis","The process by which green plants prepare food using light","photosynthesis","respiration","transpiration","digestion"],
      ["Mitochondrion","The organelle where most cellular energy is released","mitochondrion","nucleus","Golgi body","lysosome"],
      ["Evaporation","The change of a liquid into vapour from its surface","evaporation","freezing","condensation","melting"],
      ["Condensation","The change of water vapour into liquid","condensation","sublimation","boiling","melting"],
      ["Filtration","A method used to separate an insoluble solid from a liquid","filtration","distillation","churning","magnetic separation"],
      ["Force","A push or pull that can change motion or shape","force","mass","density","temperature"],
      ["Friction","A force that opposes relative motion between surfaces","friction","gravity","magnetism","buoyancy"],
      ["Gravity","The attraction between masses","gravity","friction","electricity","pressure"],
      ["Velocity","Speed in a specified direction","velocity","distance","time","mass"],
      ["Ampere","The SI unit of electric current","ampere","volt","ohm","watt"],
      ["Conductor","A material that allows electric current to pass easily","conductor","insulator","transparent","magnet"],
      ["Insulator","A material that resists the flow of electric current","insulator","conductor","electrolyte","metal"],
      ["Ecosystem","A community of organisms interacting with their environment","ecosystem","population","species","organ"],
      ["Decomposer","An organism that breaks down dead organic matter","decomposer","producer","herbivore","pollinator"],
      ["Ozone","A gas in the atmosphere that absorbs much harmful ultraviolet radiation","ozone","oxygen","nitrogen","hydrogen"],
      ["Sound","A form of energy produced by vibrations","sound","light","heat","chemical energy"],
      ["Renewable resource","A resource replenished naturally on a human timescale","renewable resource","fossil fuel","ore","plastic"]
    ],
    Mathematics: [
      ["Numerator","The number written above the fraction bar","numerator","denominator","quotient","remainder"],
      ["Denominator","The number written below the fraction bar","denominator","numerator","product","factor"],
      ["Integer","A whole number, its negative, or zero","integer","fraction","decimal only","irrational number"],
      ["Prime number","A number greater than 1 with exactly two positive factors","prime number","composite number","even number","multiple"],
      ["Factor","A number that divides another number exactly","factor","multiple","sum","difference"],
      ["Multiple","A number obtained by multiplying a given number by an integer","multiple","factor","remainder","fraction"],
      ["Perimeter","The total distance around a closed 2D shape","perimeter","area","volume","capacity"],
      ["Area","The measure of a surface enclosed by a plane figure","area","perimeter","length","mass"],
      ["Volume","The space occupied by a three-dimensional object","volume","area","perimeter","angle"],
      ["Right angle","An angle measuring 90 degrees","right angle","acute angle","obtuse angle","straight angle"],
      ["Acute angle","An angle smaller than 90 degrees","acute angle","right angle","obtuse angle","reflex angle"],
      ["Obtuse angle","An angle greater than 90 degrees but less than 180 degrees","obtuse angle","acute angle","right angle","zero angle"],
      ["Equation","A mathematical statement that two expressions are equal","equation","inequality","fraction","factorisation"],
      ["Variable","A symbol representing a number that may change","variable","constant","operator","unit"],
      ["Mean","The sum of observations divided by their number","mean","median","mode","range"],
      ["Median","The middle value of ordered data","median","mean","mode","frequency"],
      ["Mode","The value that occurs most often in a data set","mode","mean","median","range"],
      ["Probability","A measure of how likely an event is to occur","probability","perimeter","ratio","average"],
      ["Ratio","A comparison of two quantities by division","ratio","sum","product","difference"],
      ["π","The constant ratio of a circle's circumference to its diameter","pi","radius","chord","tangent"]
    ],
    English: [
      ["Noun","A word that names a person, place, thing, or idea","noun","verb","adverb","conjunction"],
      ["Pronoun","A word used in place of a noun","pronoun","preposition","adjective","interjection"],
      ["Verb","A word that expresses an action or state","verb","noun","article","conjunction"],
      ["Adjective","A word that describes a noun or pronoun","adjective","adverb","verb","preposition"],
      ["Adverb","A word that modifies a verb, adjective, or another adverb","adverb","noun","article","pronoun"],
      ["Preposition","A word that shows relation, often of place, time, or direction","preposition","pronoun","verb","interjection"],
      ["Conjunction","A word that joins words, phrases, or clauses","conjunction","article","adjective","noun"],
      ["Interjection","A word or phrase expressing sudden feeling","interjection","preposition","verb","determiner"],
      ["Subject","The part of a sentence that tells whom or what it is about","subject","object","predicate","phrase"],
      ["Predicate","The part of a sentence that says something about the subject","predicate","subject","article","clause"],
      ["Synonym","A word with a similar meaning to another word","synonym","antonym","homophone","prefix"],
      ["Antonym","A word with the opposite meaning to another word","antonym","synonym","suffix","phrase"],
      ["Prefix","A group of letters added to the beginning of a word","prefix","suffix","root","clause"],
      ["Suffix","A group of letters added to the end of a word","suffix","prefix","subject","tense"],
      ["Past tense","A verb form generally used for an action in past time","past tense","present tense","future tense","imperative"],
      ["Passive voice","A construction in which the subject receives the action","passive voice","active voice","direct speech","question tag"],
      ["Direct speech","The exact words spoken by a person, quoted directly","direct speech","indirect speech","passive voice","reported question"],
      ["Article","The words a, an, and the","article","pronoun","modal","conjunction"],
      ["Paragraph","A group of related sentences developing one main idea","paragraph","syllable","letter","punctuation mark"],
      ["Punctuation","The marks used to clarify meaning and sentence structure","punctuation","spelling","pronunciation","vocabulary"]
    ],
    Hindi: [
      ["संज्ञा","किसी व्यक्ति, वस्तु, स्थान या भाव के नाम को कहते हैं","संज्ञा","सर्वनाम","क्रिया","विशेषण"],
      ["सर्वनाम","संज्ञा के स्थान पर प्रयुक्त होने वाला शब्द","सर्वनाम","संज्ञा","क्रिया","समुच्चयबोधक"],
      ["क्रिया","जिस शब्द से किसी काम के करने या होने का बोध हो","क्रिया","विशेषण","संज्ञा","अव्यय"],
      ["विशेषण","संज्ञा या सर्वनाम की विशेषता बताने वाला शब्द","विशेषण","क्रिया","सर्वनाम","संबंधबोधक"],
      ["अव्यय","जिस शब्द के रूप में लिंग, वचन आदि से परिवर्तन नहीं होता","अव्यय","संज्ञा","सर्वनाम","विशेषण"],
      ["पर्यायवाची","समान या मिलते-जुलते अर्थ वाले शब्द","पर्यायवाची","विलोम","अनेकार्थी","श्रुतिसम"],
      ["विलोम","विपरीत अर्थ बताने वाले शब्द","विलोम","पर्यायवाची","तत्सम","तद्भव"],
      ["मुहावरा","विशेष अर्थ देने वाला प्रचलित वाक्यांश","मुहावरा","संधि","समास","वर्ण"],
      ["लोकोक्ति","अनुभव या सीख बताने वाला प्रचलित कथन","लोकोक्ति","उपसर्ग","प्रत्यय","कारक"],
      ["उपसर्ग","शब्द के आरंभ में जुड़कर अर्थ बदलने वाला अंश","उपसर्ग","प्रत्यय","समास","विभक्ति"],
      ["प्रत्यय","शब्द के अंत में जुड़कर नया शब्द बनाने वाला अंश","प्रत्यय","उपसर्ग","संधि","लिंग"],
      ["संधि","दो वर्णों के मेल से होने वाला परिवर्तन","संधि","समास","कारक","वचन"],
      ["समास","दो या अधिक शब्दों के संक्षिप्त मेल से बना शब्द","समास","संधि","विराम","अलंकार"],
      ["कर्ता कारक","क्रिया करने वाले का बोध कराने वाला कारक","कर्ता कारक","कर्म कारक","करण कारक","अपादान कारक"],
      ["वर्तमान काल","जिससे अभी के समय में काम होने का बोध हो","वर्तमान काल","भूतकाल","भविष्यत् काल","आज्ञार्थ"],
      ["भूतकाल","जिससे बीते हुए समय में काम होने का बोध हो","भूतकाल","वर्तमान काल","भविष्यत् काल","संभावना"],
      ["वचन","शब्द के एक या अनेक होने का बोध","वचन","लिंग","पुरुष","काल"],
      ["लिंग","शब्द के स्त्री या पुरुष जाति का व्याकरणिक भेद","लिंग","वचन","कारक","काल"],
      ["रस","काव्य पढ़ने या सुनने से उत्पन्न भावानुभूति","रस","छंद","अलंकार","समास"],
      ["अलंकार","काव्य की भाषा को सुंदर और प्रभावशाली बनाने वाला तत्व","अलंकार","कारक","वचन","विराम"]
    ],
    SST: [
      ["संविधान","देश के शासन के मूल नियमों और सिद्धांतों का दस्तावेज","संविधान","जनगणना","बजट","मानचित्र"],
      ["लोकतंत्र","ऐसी शासन व्यवस्था जिसमें जनता प्रतिनिधि चुनती है","लोकतंत्र","राजतंत्र","तानाशाही","उपनिवेशवाद"],
      ["संसद","केंद्र स्तर पर कानून बनाने वाली संस्था","संसद","न्यायालय","निर्वाचन आयोग","मंत्रालय"],
      ["मौलिक अधिकार","संविधान द्वारा नागरिकों को दिए गए बुनियादी अधिकार","मौलिक अधिकार","कर","कर्तव्य सूची","नीति"],
      ["अक्षांश","भूमध्य रेखा से उत्तर या दक्षिण की कोणीय दूरी","अक्षांश","देशांतर","ऊँचाई","समय क्षेत्र"],
      ["देशांतर","प्रधान मध्याह्न रेखा से पूर्व या पश्चिम की कोणीय दूरी","देशांतर","अक्षांश","वर्षा","दाब"],
      ["भूमध्य रेखा","0° अक्षांश की काल्पनिक रेखा","भूमध्य रेखा","कर्क रेखा","मकर रेखा","प्रधान मध्याह्न"],
      ["मानसून","ऋतु के अनुसार दिशा बदलने वाली पवन प्रणाली","मानसून","समुद्री धारा","चक्रवात","भूकंप"],
      ["जलोढ़ मिट्टी","नदियों द्वारा जमा किए गए अवसाद से बनी मिट्टी","जलोढ़ मिट्टी","काली मिट्टी","लाल मिट्टी","लेटराइट मिट्टी"],
      ["नवीकरणीय संसाधन","ऐसा संसाधन जो प्राकृतिक रूप से फिर से उपलब्ध हो सकता है","नवीकरणीय संसाधन","खनिज ईंधन","धातु अयस्क","जीवाश्म"],
      ["कृषि","फसल उगाने और पशुपालन से जुड़ी आर्थिक गतिविधि","कृषि","खनन","व्यापार","परिवहन"],
      ["प्राथमिक क्षेत्र","प्राकृतिक संसाधनों से सीधे जुड़ी आर्थिक गतिविधियों का क्षेत्र","प्राथमिक क्षेत्र","द्वितीयक क्षेत्र","तृतीयक क्षेत्र","सेवा कर"],
      ["मुद्रा","वस्तुओं और सेवाओं के लेन-देन में स्वीकार माध्यम","मुद्रा","बार्टर","पूँजी","ऋण"],
      ["मांग","किसी कीमत पर खरीदी जाने की इच्छा और क्षमता","मांग","आपूर्ति","बचत","उत्पादन"],
      ["आपूर्ति","विक्रेताओं द्वारा बाजार में बिक्री हेतु उपलब्ध मात्रा","आपूर्ति","मांग","उपभोग","आय"],
      ["शहरीकरण","शहरों की आबादी और क्षेत्र के बढ़ने की प्रक्रिया","शहरीकरण","वनरोपण","मरुस्थलीकरण","प्रवास निषेध"],
      ["जनगणना","जनसंख्या से संबंधित आधिकारिक गणना और जानकारी संग्रह","जनगणना","चुनाव","सर्वेक्षण मौसम","बजट"],
      ["संसाधन संरक्षण","संसाधनों का विवेकपूर्ण उपयोग और सुरक्षा","संसाधन संरक्षण","अत्यधिक दोहन","अपव्यय","प्रदूषण"],
      ["औद्योगिक क्रांति","उत्पादन में मशीनों और कारखानों के बढ़ते उपयोग का ऐतिहासिक परिवर्तन","औद्योगिक क्रांति","हरित क्रांति","श्वेत क्रांति","डिजिटल विभाजन"],
      ["स्थानीय स्वशासन","गाँव या शहर के स्थानीय मामलों का निर्वाचित संस्थाओं द्वारा संचालन","स्थानीय स्वशासन","केंद्रीय शासन","सैन्य शासन","विदेश नीति"]
    ]
  };
  const classes = ["Class 6","Class 7","Class 8","Class 10"];
  const prompts = [
    (term,def)=>({q:"Which term means: "+def+"?",correct:term}),
    (term,def)=>({q:"Identify the correct term for this description: "+def+".",correct:term}),
    (term,def)=>({q:"The description '"+def+"' refers to which concept?",correct:term}),
    (term,def)=>({q:"Choose the concept that matches: "+def+".",correct:term}),
    (term,def)=>({q:"Which of these is defined as '"+def+"'?",correct:term}),
    (term,def)=>({q:"Select the best match for the following meaning: "+def+".",correct:term})
  ];
  for(const cls of classes){
    for(const subject of Object.keys(facts)){
      const rows=facts[subject];
      const bank=[];
      rows.forEach((row,i)=>{
        for(let style=0;style<6;style++){
          const [term,def,...wrong]=row;
          const p=prompts[style](term,def);
          const opts=[term,...wrong];
          const shift=(i+style)%4;
          const ordered=opts.slice(shift).concat(opts.slice(0,shift));
          bank.push({q:p.q,o:ordered,a:ordered.indexOf(term),d:style===0||style===3?"Easy":style===1||style===4?"Medium":"Hard"});
        }
      });
      banks[cls+"|"+subject]=bank;
    }
  }
})();
 
  let questions = [];
  let current = 0;
  let score = 0;
  let answered = false;
  let timeLeft = 30;
  let timer = null;

  const get = id => document.getElementById(id);
  const setup = get("sh-quiz-setup");
  const screen = get("sh-quiz-screen");
  const result = get("sh-quiz-result");
  const start = get("sh-quiz-start");
  const next = get("sh-quiz-next");

  function shuffle(array){
    const copy = array.slice();
    for(let i=copy.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    return copy;
  }

  function stopTimer(){
    clearInterval(timer);
    timer = null;
  }

  function startTimer(){
    stopTimer();
    timeLeft = 30;
    get("sh-quiz-timer").innerText = "⏱️ " + timeLeft + " seconds";

    timer = setInterval(()=>{
      timeLeft--;
      get("sh-quiz-timer").innerText = "⏱️ " + timeLeft + " seconds";
      if(timeLeft <= 0){
        stopTimer();
        checkAnswer(-1);
      }
    },1000);
  }

  function showQuestion(){
    answered = false;
    const item = questions[current];

    get("sh-quiz-progress").innerText =
      "Question " + (current+1) + " / " + questions.length +
      " | Score: " + score;

    get("sh-quiz-question").innerText = item.q;
    get("sh-quiz-feedback").innerText = "";
    get("sh-quiz-options").innerHTML = "";
    next.style.display = "none";

    item.o.forEach((option,index)=>{
      const btn = document.createElement("button");
      btn.className = "sh-option";
      btn.innerText = option;
      btn.onclick = ()=>checkAnswer(index);
      get("sh-quiz-options").appendChild(btn);
    });

    startTimer();
  }

  function checkAnswer(index){
    if(answered) return;
    answered = true;
    stopTimer();

    const item = questions[current];
    const buttons = get("sh-quiz-options").querySelectorAll("button");
    buttons.forEach(btn=>btn.disabled=true);

    if(index === item.a){
      score += 10;
      get("sh-quiz-feedback").innerText = "✅ Correct! +10 Points";
    } else if(index === -1){
      get("sh-quiz-feedback").innerText =
        "⏰ Time's up! Correct answer: " + item.o[item.a];
    } else {
      get("sh-quiz-feedback").innerText =
        "❌ Wrong! Correct answer: " + item.o[item.a];
    }

    get("sh-quiz-progress").innerText =
      "Question " + (current+1) + " / " +
      questions.length + " | Score: " + score;

    next.style.display = "block";
  }

  function finishQuiz(){
    stopTimer();
    screen.style.display = "none";
    result.style.display = "block";
    get("sh-quiz-score").innerText =
      score + " / " + (questions.length*10) + " Points";

    get("sh-quiz-message-result").innerText =
      score >= questions.length*8 ? "Excellent work! 🏆" :
      score >= questions.length*5 ? "Good effort! Keep practising! ⭐" :
      "Keep learning and try again! 💪";
  }

  start.onclick = ()=>{
    const cls = get("sh-quiz-class").value;
    const subject = get("sh-quiz-subject").value;
    const level = get("sh-quiz-level").value;

    if(!cls || !subject){
      get("sh-quiz-message").innerText =
        "Please select your class and subject.";
      return;
    }

    const key = cls + "|" + subject;
    let bank = banks[key] || [];

    if(level !== "All"){
      bank = bank.filter(q=>q.d===level);
    }

    if(bank.length === 0){
  get("sh-quiz-message").innerText =
    "Is difficulty ke questions abhi available nahi hain.";
  return;
  }

    questions = shuffle(bank).slice(0,20);
    current = 0;
    score = 0;

    setup.style.display = "none";
    result.style.display = "none";
    screen.style.display = "block";
    showQuestion();
  };

  next.onclick = ()=>{
    current++;
    if(current < questions.length){
      showQuestion();
    } else {
      finishQuiz();
    }
  };

  get("sh-quiz-restart").onclick = ()=>{
    stopTimer();
    result.style.display = "none";
    screen.style.display = "none";
    setup.style.display = "block";
    get("sh-quiz-message").innerText = "";
  };
})();
  