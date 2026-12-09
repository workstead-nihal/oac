import { useState, useEffect, useMemo } from 'react';
import { Scroll, X, CheckCircle, Sparkles, ExternalLink, RefreshCw } from 'lucide-react';

const questDatabase = [
  // Original 5
  { question: "Which of these is the highest-grossing anime film of all time?", options: ["Your Name", "Spirited Away", "Demon Slayer: Mugen Train", "Suzume"], answer: "Demon Slayer: Mugen Train" },
  { question: "What is the name of the Nine-Tailed Fox in Naruto?", options: ["Shukaku", "Kurama", "Gyuki", "Matatabi"], answer: "Kurama" },
  { question: "In Attack on Titan, who is the commander of the Survey Corps?", options: ["Levi Ackerman", "Erwin Smith", "Hange Zoë", "Dot Pixis"], answer: "Erwin Smith" },
  { question: "Which breathing style does Zenitsu Agatsuma use?", options: ["Water Breathing", "Thunder Breathing", "Beast Breathing", "Flame Breathing"], answer: "Thunder Breathing" },
  { question: "What is the name of Goku's signature attack?", options: ["Rasengan", "Getsuga Tensho", "Kamehameha", "Spirit Bomb"], answer: "Kamehameha" },

  // Naruto (6-15)
  { question: "Who was the First Hokage of the Hidden Leaf Village?", options: ["Tobirama Senju", "Hiruzen Sarutobi", "Minato Namikaze", "Hashirama Senju"], answer: "Hashirama Senju" },
  { question: "What is Kakashi Hatake's nickname?", options: ["The White Fang", "The Copy Ninja", "The Yellow Flash", "The Red Fiend"], answer: "The Copy Ninja" },
  { question: "Which Akatsuki member uses explosive clay?", options: ["Sasori", "Deidara", "Hidan", "Kakuzu"], answer: "Deidara" },
  { question: "What is the name of Sasuke Uchiha's Mangekyou Sharingan ability that creates black flames?", options: ["Tsukuyomi", "Amaterasu", "Susanoo", "Izanagi"], answer: "Amaterasu" },
  { question: "Who teaches Naruto the Rasengan?", options: ["Kakashi", "Iruka", "Jiraiya", "Tsunade"], answer: "Jiraiya" },
  { question: "What village is Gaara from?", options: ["Hidden Leaf", "Hidden Sand", "Hidden Cloud", "Hidden Mist"], answer: "Hidden Sand" },
  { question: "Who is Itachi Uchiha's partner in the Akatsuki?", options: ["Kisame Hoshigaki", "Deidara", "Orochimaru", "Pain"], answer: "Kisame Hoshigaki" },
  { question: "What is the highest rank a ninja can achieve in their village?", options: ["Jonin", "Chunin", "Anbu", "Kage"], answer: "Kage" },
  { question: "Which of the Legendary Sannin relies on medical ninjutsu?", options: ["Jiraiya", "Orochimaru", "Tsunade", "Danzo"], answer: "Tsunade" },
  { question: "What is the name of the cursed seal Orochimaru gives to Sasuke?", options: ["Seal of Earth", "Seal of Heaven", "Seal of Fire", "Seal of Water"], answer: "Seal of Heaven" },

  // One Piece (16-25)
  { question: "What is Monkey D. Luffy's ultimate goal?", options: ["Find the All Blue", "Map the world", "Become the Pirate King", "Defeat the Marines"], answer: "Become the Pirate King" },
  { question: "Which Devil Fruit did Luffy eat?", options: ["Gomu Gomu no Mi", "Mera Mera no Mi", "Ope Ope no Mi", "Bara Bara no Mi"], answer: "Gomu Gomu no Mi" },
  { question: "Who is the navigator of the Straw Hat Pirates?", options: ["Robin", "Nami", "Vivi", "Carrot"], answer: "Nami" },
  { question: "How many swords does Roronoa Zoro use in combat?", options: ["One", "Two", "Three", "Four"], answer: "Three" },
  { question: "What is the name of the Straw Hat Pirates' first ship?", options: ["Thousand Sunny", "Going Merry", "Red Force", "Oro Jackson"], answer: "Going Merry" },
  { question: "Who gave Luffy his signature straw hat?", options: ["Gold Roger", "Whitebeard", "Shanks", "Garp"], answer: "Shanks" },
  { question: "What is Sanji's role on the ship?", options: ["Doctor", "Sniper", "Shipwright", "Cook"], answer: "Cook" },
  { question: "Which sea is considered the most dangerous in the One Piece world?", options: ["East Blue", "The Grand Line", "The New World", "The Calm Belt"], answer: "The New World" },
  { question: "What was Tony Tony Chopper before he ate his Devil Fruit?", options: ["A human", "A dog", "A reindeer", "A bear"], answer: "A reindeer" },
  { question: "Who is known as the 'Surgeon of Death'?", options: ["Chopper", "Trafalgar Law", "Eustass Kid", "Basil Hawkins"], answer: "Trafalgar Law" },

  // Dragon Ball (26-35)
  { question: "What planet is Goku originally from?", options: ["Earth", "Namek", "Vegeta", "Vampa"], answer: "Vegeta" },
  { question: "How many Dragon Balls are needed to summon Shenron?", options: ["Five", "Six", "Seven", "Eight"], answer: "Seven" },
  { question: "Who is the Prince of all Saiyans?", options: ["Goku", "Broly", "Trunks", "Vegeta"], answer: "Vegeta" },
  { question: "What is the maximum gravity Goku trains in on his way to Namek?", options: ["10x", "50x", "100x", "500x"], answer: "100x" },
  { question: "Who destroys Planet Vegeta?", options: ["Beerus", "Frieza", "Majin Buu", "Cell"], answer: "Frieza" },
  { question: "Which transformation is characterized by silver hair?", options: ["Super Saiyan Blue", "Super Saiyan God", "Ultra Instinct", "Ultra Ego"], answer: "Ultra Instinct" },
  { question: "Who is Gohan's first martial arts teacher?", options: ["Goku", "Master Roshi", "Piccolo", "Krillin"], answer: "Piccolo" },
  { question: "What technique allows Goku to travel instantly to any known ki signature?", options: ["Instant Transmission", "Flying Nimbus", "Kaioken", "Afterimage"], answer: "Instant Transmission" },
  { question: "Who creates the Cell Games?", options: ["Dr. Gero", "Frieza", "Cell", "Babidi"], answer: "Cell" },
  { question: "What is the name of Vegeta's signature ki attack?", options: ["Kamehameha", "Special Beam Cannon", "Galick Gun", "Destructo Disc"], answer: "Galick Gun" },

  // Attack on Titan (36-45)
  { question: "What is the name of the outermost wall in Paradis Island?", options: ["Wall Rose", "Wall Sina", "Wall Maria", "Wall Sheena"], answer: "Wall Maria" },
  { question: "Who is the Colossal Titan that breaches Shiganshina?", options: ["Reiner Braun", "Bertholdt Hoover", "Zeke Yeager", "Armin Arlert"], answer: "Bertholdt Hoover" },
  { question: "What is Mikasa's last name?", options: ["Yeager", "Arlert", "Ackerman", "Smith"], answer: "Ackerman" },
  { question: "Which Titan can crystalize its skin to create hardened armor?", options: ["Female Titan", "Armored Titan", "War Hammer Titan", "All of the above"], answer: "All of the above" },
  { question: "What does ODM gear stand for?", options: ["Omni-Directional Mobility", "Outer-Defense Mechanism", "Over-Drive Motor", "Offensive-Defensive Maneuver"], answer: "Omni-Directional Mobility" },
  { question: "Who is the true king of the walls?", options: ["Karl Fritz", "Rod Reiss", "Willy Tybur", "Erwin Smith"], answer: "Rod Reiss" },
  { question: "What is hidden in the basement of Eren's childhood home?", options: ["Gold", "Weapons", "Grisha's Journals", "Titan Serums"], answer: "Grisha's Journals" },
  { question: "Which regiment is responsible for exploring outside the walls?", options: ["Garrison Regiment", "Military Police Brigade", "Survey Corps", "Cadet Corps"], answer: "Survey Corps" },
  { question: "Who holds the Beast Titan power?", options: ["Eren Yeager", "Zeke Yeager", "Grisha Yeager", "Marcel Galliard"], answer: "Zeke Yeager" },
  { question: "What is the name of the founding Ymir's coordinate dimension?", options: ["The Paths", "The Nexus", "The Origin", "The Source"], answer: "The Paths" },

  // Demon Slayer (46-55)
  { question: "What is Tanjiro Kamado's primary motivation?", options: ["To become a Hashira", "To cure his sister", "To find his father", "To master Sun Breathing"], answer: "To cure his sister" },
  { question: "Who is the creator of all demons?", options: ["Akaza", "Kokushibo", "Muzan Kibutsuji", "Douma"], answer: "Muzan Kibutsuji" },
  { question: "What color does Tanjiro's Nichirin sword turn?", options: ["Red", "Blue", "Black", "Yellow"], answer: "Black" },
  { question: "Which Hashira wears a boar's head?", options: ["Tengen Uzui", "Sanemi Shinazugawa", "Inosuke Hashibira", "None (Inosuke isn't a Hashira)"], answer: "None (Inosuke isn't a Hashira)" },
  { question: "What breathing style does Giyu Tomioka use?", options: ["Water", "Wind", "Flame", "Serpent"], answer: "Water" },
  { question: "What is Nezuko's Blood Demon Art?", options: ["Exploding Blood", "Ice Manipulation", "Thread Manipulation", "Dream Manipulation"], answer: "Exploding Blood" },
  { question: "Who is the Flame Hashira?", options: ["Tengen Uzui", "Kyojuro Rengoku", "Muichiro Tokito", "Mitsuri Kanroji"], answer: "Kyojuro Rengoku" },
  { question: "What flower is deadly to demons?", options: ["Spider Lily", "Wisteria", "Lotus", "Cherry Blossom"], answer: "Wisteria" },
  { question: "What rank is Akaza in the Twelve Kizuki?", options: ["Upper Rank 1", "Upper Rank 2", "Upper Rank 3", "Lower Rank 1"], answer: "Upper Rank 3" },
  { question: "What sense does Tanjiro have that is extremely heightened?", options: ["Sight", "Hearing", "Smell", "Touch"], answer: "Smell" },

  // Jujutsu Kaisen (56-65)
  { question: "Who is the King of Curses?", options: ["Satoru Gojo", "Suguru Geto", "Ryomen Sukuna", "Mahito"], answer: "Ryomen Sukuna" },
  { question: "What is Yuji Itadori's club before joining Jujutsu High?", options: ["Kendo Club", "Occult Research Club", "Track and Field", "Drama Club"], answer: "Occult Research Club" },
  { question: "What is the name of Gojo Satoru's Domain Expansion?", options: ["Malevolent Shrine", "Chimera Shadow Garden", "Infinite Void", "Coffin of the Iron Mountain"], answer: "Infinite Void" },
  { question: "How many fingers does Sukuna have in total?", options: ["10", "15", "20", "25"], answer: "20" },
  { question: "What weapon does Maki Zenin primarily use?", options: ["A cursed sword", "A cursed gun", "A cursed spear (Playful Cloud)", "Cursed throwing knives"], answer: "A cursed spear (Playful Cloud)" },
  { question: "What is Megumi Fushiguro's innate technique?", options: ["Cursed Speech", "Ten Shadows Technique", "Limitless", "Boogie Woogie"], answer: "Ten Shadows Technique" },
  { question: "Who says 'Tuna Mayo' to communicate?", options: ["Panda", "Toge Inumaki", "Yuta Okkotsu", "Kento Nanami"], answer: "Toge Inumaki" },
  { question: "What ratio does Nanami target to trigger a critical hit?", options: ["5:5", "6:4", "7:3", "8:2"], answer: "7:3" },
  { question: "What is Mahito's cursed technique?", options: ["Idle Transfiguration", "Disaster Plants", "Cleave", "Blood Manipulation"], answer: "Idle Transfiguration" },
  { question: "Who was Satoru Gojo's best friend?", options: ["Kento Nanami", "Suguru Geto", "Masamichi Yaga", "Toji Fushiguro"], answer: "Suguru Geto" },

  // My Hero Academia (66-75)
  { question: "What is Izuku Midoriya's hero name?", options: ["Great Explosion Murder God Dynamight", "Red Riot", "Deku", "Uravity"], answer: "Deku" },
  { question: "What quirk does Katsuki Bakugo possess?", options: ["Fire", "Explosion", "Hardening", "Acid"], answer: "Explosion" },
  { question: "Who is the homeroom teacher for Class 1-A?", options: ["All Might", "Present Mic", "Shota Aizawa", "Midnight"], answer: "Shota Aizawa" },
  { question: "What is the name of All Might's Quirk?", options: ["Super Strength", "One For All", "All For One", "Muscle Augmentation"], answer: "One For All" },
  { question: "Which student has the quirk 'Half-Cold Half-Hot'?", options: ["Momo Yaoyorozu", "Denki Kaminari", "Shoto Todoroki", "Eijiro Kirishima"], answer: "Shoto Todoroki" },
  { question: "Who is the main antagonist and leader of the League of Villains?", options: ["Overhaul", "Dabi", "Tomura Shigaraki", "Stain"], answer: "Tomura Shigaraki" },
  { question: "What is Ochaco Uraraka's quirk?", options: ["Creation", "Invisibility", "Zero Gravity", "Frog"], answer: "Zero Gravity" },
  { question: "What school do the main characters attend?", options: ["Shiketsu High", "U.A. High School", "Ketsubutsu Academy", "Seijin High"], answer: "U.A. High School" },
  { question: "What is the name of the Hero Killer?", options: ["Dabi", "Stain", "Muscular", "Toga"], answer: "Stain" },
  { question: "Which pro hero has the quirk 'Fierce Wings'?", options: ["Endeavor", "Best Jeanist", "Hawks", "Mirko"], answer: "Hawks" },

  // Bleach (76-85)
  { question: "What is Ichigo Kurosaki's Zanpakuto named?", options: ["Zangetsu", "Senbonzakura", "Kyoka Suigetsu", "Hyorinmaru"], answer: "Zangetsu" },
  { question: "Who gives Ichigo his Soul Reaper powers?", options: ["Byakuya Kuchiki", "Rukia Kuchiki", "Kisuke Urahara", "Sosuke Aizen"], answer: "Rukia Kuchiki" },
  { question: "What is the term for the release of a Zanpakuto's ultimate form?", options: ["Shikai", "Bankai", "Kido", "Hollowfication"], answer: "Bankai" },
  { question: "Who is the captain of the 6th Division?", options: ["Kenpachi Zaraki", "Toshiro Hitsugaya", "Byakuya Kuchiki", "Shunsui Kyoraku"], answer: "Byakuya Kuchiki" },
  { question: "What are the corrupted human souls in Bleach called?", options: ["Quincy", "Arrancar", "Hollows", "Shinigami"], answer: "Hollows" },
  { question: "Who is the main antagonist of the Arrancar arc?", options: ["Yhwach", "Gin Ichimaru", "Sosuke Aizen", "Ulquiorra Cifer"], answer: "Sosuke Aizen" },
  { question: "What weapon do the Quincy primarily use?", options: ["Swords", "Spears", "Bows", "Guns"], answer: "Bows" },
  { question: "What is Orihime Inoue's power called?", options: ["Fullbring", "Shun Shun Rikka", "Kido", "Bringer Light"], answer: "Shun Shun Rikka" },
  { question: "Where do Soul Reapers live?", options: ["Hueco Mundo", "The Human World", "Soul Society", "Wandenreich"], answer: "Soul Society" },
  { question: "Who was the founder of the Gotei 13?", options: ["Genryusai Shigekuni Yamamoto", "Yhwach", "Ichibe Hyosube", "Sosuke Aizen"], answer: "Genryusai Shigekuni Yamamoto" },

  // Hunter x Hunter (86-95)
  { question: "What is Gon Freecss's main motivation to become a Hunter?", options: ["To get rich", "To find his father", "To defeat the Phantom Troupe", "To explore the Dark Continent"], answer: "To find his father" },
  { question: "What is the name of the life energy used in the series?", options: ["Ki", "Chakra", "Nen", "Reiatsu"], answer: "Nen" },
  { question: "Which character is an assassin from the Zoldyck family?", options: ["Kurapika", "Leorio", "Killua", "Hisoka"], answer: "Killua" },
  { question: "What is Hisoka's Nen ability called?", options: ["Bungee Gum", "Texture Surprise", "Needle Men", "Crazy Slots"], answer: "Bungee Gum" },
  { question: "Who is the leader of the Phantom Troupe?", options: ["Feitan", "Chrollo Lucilfer", "Uvogin", "Machi"], answer: "Chrollo Lucilfer" },
  { question: "What game do Meruem and Komugi play continuously?", options: ["Chess", "Shogi", "Gungi", "Go"], answer: "Gungi" },
  { question: "Which Nen category allows the user to change the properties of their aura?", options: ["Enhancer", "Transmuter", "Conjurer", "Specialist"], answer: "Transmuter" },
  { question: "Who was the Chairman of the Hunter Association during the Chimera Ant arc?", options: ["Ging Freecss", "Pariston Hill", "Isaac Netero", "Biscuit Krueger"], answer: "Isaac Netero" },
  { question: "What is Kurapika's primary goal?", options: ["To master Nen", "To find his father", "To become Chairman", "To avenge the Kurta Clan"], answer: "To avenge the Kurta Clan" },
  { question: "What weapon does Gon traditionally use in the beginning of the series?", options: ["A sword", "A fishing rod", "Two yo-yos", "A dagger"], answer: "A fishing rod" },

  // Mixed Anime & General Otaku Trivia (96-105)
  { question: "Whose notebook can kill anyone whose name is written in it?", options: ["Lelouch vi Britannia", "Light Yagami", "Spike Spiegel", "Shinji Ikari"], answer: "Light Yagami" },
  { question: "In Fullmetal Alchemist, what is the ultimate taboo of alchemy?", options: ["Creating gold", "Human transmutation", "Destroying souls", "Altering time"], answer: "Human transmutation" },
  { question: "What is the name of the virtual reality game in Sword Art Online?", options: ["Alfheim Online", "Gun Gale Online", "Sword Art Online", "Underworld"], answer: "Sword Art Online" },
  { question: "In Tokyo Ghoul, what is the only human food ghouls can consume without getting sick?", options: ["Coffee", "Apples", "Bread", "Watermelon"], answer: "Coffee" },
  { question: "What is the catchphrase of JoJo's Jotaro Kujo?", options: ["Muda Muda!", "Yare Yare Daze", "Ora Ora!", "Wryyyyy!"], answer: "Yare Yare Daze" },
  { question: "Which anime features the 'Elric Brothers'?", options: ["Blue Exorcist", "Fullmetal Alchemist", "Soul Eater", "D.Gray-man"], answer: "Fullmetal Alchemist" },
  { question: "In Steins;Gate, what household appliance is used as a time machine?", options: ["A refrigerator", "A microwave", "A television", "A washing machine"], answer: "A microwave" },
  { question: "What sport is featured in the anime Haikyuu!!?", options: ["Basketball", "Swimming", "Volleyball", "Tennis"], answer: "Volleyball" },
  { question: "Who is the main protagonist of Cowboy Bebop?", options: ["Jet Black", "Vash the Stampede", "Spike Spiegel", "Faye Valentine"], answer: "Spike Spiegel" },
  { question: "In One Punch Man, what is Saitama's hero rank at the beginning of the series?", options: ["S-Class", "A-Class", "B-Class", "C-Class"], answer: "C-Class" },

  // Modern Hits, Studio Ghibli & Gaming (106-125)
  { question: "In Chainsaw Man, what is the name of Denji's chainsaw devil companion?", options: ["Kon", "Pochita", "Meowy", "Bucky"], answer: "Pochita" },
  { question: "In Spy x Family, what is Anya Forger's favorite snack?", options: ["Takoyaki", "Peanuts", "Mochi", "Ramen"], answer: "Peanuts" },
  { question: "In Solo Leveling, what is Sung Jinwoo's famous shadow command?", options: ["Awaken", "Arise", "Summon", "Rise"], answer: "Arise" },
  { question: "In Frieren: Beyond Journey's End, what was Frieren's role in the Hero's Party?", options: ["Warrior", "Priest", "Mage", "Rogue"], answer: "Mage" },
  { question: "In Dandadan, what is the name of Okarun's occult-loving classmate?", options: ["Momo Ayase", "Aira Shiratori", "Seiko Ayase", "Vamola"], answer: "Momo Ayase" },
  { question: "Which Studio Ghibli film features the spirit No-Face?", options: ["My Neighbor Totoro", "Howl's Moving Castle", "Spirited Away", "Princess Mononoke"], answer: "Spirited Away" },
  { question: "In Vinland Saga, who is Thorfinn's father?", options: ["Askeladd", "Thors", "Thorkell", "Canute"], answer: "Thors" },
  { question: "In Blue Lock, who is the eccentric director behind the striker project?", options: ["Anri Teieri", "Jinpachi Ego", "Noel Noa", "Julian Loki"], answer: "Jinpachi Ego" },
  { question: "In Mob Psycho 100, what is Mob's real name?", options: ["Ritsu Kageyama", "Shigeo Kageyama", "Reigen Arataka", "Teruki Hanazawa"], answer: "Shigeo Kageyama" },
  { question: "In Neon Genesis Evangelion, what organization pilots the Eva units?", options: ["SEELE", "NERV", "WILLE", "GEHIRN"], answer: "NERV" },
  { question: "In Code Geass, what is Lelouch's masked alter ego called?", options: ["Suzaku", "Zero", "Kallen", "V.V."], answer: "Zero" },
  { question: "In Kaguya-sama: Love Is War, what school do Miyuki and Kaguya attend?", options: ["Sakuragaoka High", "Shuchiin Academy", "Kunugigaoka", "Totsuki Academy"], answer: "Shuchiin Academy" },
  { question: "In Cyberpunk: Edgerunners, who is the main protagonist?", options: ["Maine", "David Martinez", "Lucy", "Rebecca"], answer: "David Martinez" },
  { question: "In Tekken, who is the iconic founder of the Mishima Zaibatsu?", options: ["Kazuya Mishima", "Jin Kazama", "Heihachi Mishima", "Lars Alexandersson"], answer: "Heihachi Mishima" },
  { question: "In Genshin Impact, which nation is inspired by Japan?", options: ["Mondstadt", "Liyue", "Inazuma", "Fontaine"], answer: "Inazuma" },
  { question: "In Persona 5, what is the name of the Phantom Thieves' cat-like companion?", options: ["Teddie", "Koromaru", "Morgana", "Aigis"], answer: "Morgana" },
  { question: "In Your Name (Kimi no Na wa), what causes Mitsuha and Taki's first connection?", options: ["A falling star", "Body swapping", "A magic mirror", "A train ticket"], answer: "Body swapping" },
  { question: "In Bocchi the Rock!, what instrument does Hitori Gotoh play?", options: ["Bass", "Drums", "Lead Guitar", "Keyboard"], answer: "Lead Guitar" },
  { question: "In Oshi no Ko, what is the name of the idol group Ai Hoshino belonged to?", options: ["B-Komachi", "Aqours", "Kessoku Band", "Walküre"], answer: "B-Komachi" },
  { question: "Which anime studio animated Jujutsu Kaisen and Chainsaw Man?", options: ["Ufotable", "MAPPA", "Bones", "Kyoto Animation"], answer: "MAPPA" }
];

const optionLabels = ['A', 'B', 'C', 'D'];

export default function QuestPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [questState, setQuestState] = useState<'question' | 'wrong' | 'cleared'>('question');
  const [questionOffset, setQuestionOffset] = useState(0);
  const [showNotification, setShowNotification] = useState(true);
  const [isCompletedToday, setIsCompletedToday] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setShowNotification(true);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;
    if (showNotification) {
      hideTimer = setTimeout(() => {
        setShowNotification(false);
      }, 15000);
    }
    return () => clearTimeout(hideTimer);
  }, [showNotification]);

  const todayStr = new Date().toDateString();

  useEffect(() => {
    let savedDate = null;
    try {
      savedDate = localStorage.getItem('oac_quest_date');
    } catch {
      // Privacy settings can block storage; the quest must still work for this visit.
    }
    if (savedDate === todayStr) {
      setIsCompletedToday(true);
      setQuestState('cleared');
    }
  }, [todayStr]);

  const activeTrivia = useMemo(() => {
    const startDate = new Date('2024-01-01T00:00:00Z').getTime();
    const today = new Date().getTime();
    const daysPassed = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
    const questionIndex = (daysPassed + questionOffset) % questDatabase.length;
    return questDatabase[questionIndex];
  }, [questionOffset]);

  const handleAnswer = (selected: string) => {
    if (selected === activeTrivia.answer) {
      setQuestState('cleared');
      setIsCompletedToday(true);

      try {
        localStorage.setItem('oac_quest_date', todayStr);
      } catch {
        // Completion remains available in React state if persistence is blocked.
      }
    } else {
      setQuestState('wrong');
      setTimeout(() => setQuestState('question'), 1500);
    }
  };

  const handlePlayAnother = () => {
    setQuestionOffset((prev) => prev + 1);
    setQuestState('question');
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2">
        {showNotification && !isOpen && (
          <button
            type="button"
            className={`animate-fade-in text-[#0C0C0C] text-xs font-bold px-3.5 py-2 rounded-t-xl rounded-bl-xl shadow-[0_0_14px_rgba(243,179,52,0.45)] flex items-center gap-1.5 cursor-pointer transition-all duration-300 ${
              isCompletedToday ? 'bg-[#34D399]' : 'bg-[#F3B334]'
            }`}
            onClick={() => setIsOpen(true)}
          >
            {isCompletedToday ? <CheckCircle size={14} /> : <Sparkles size={14} />}
            <span>{isCompletedToday ? 'Quest cleared today' : 'Daily Quest!'}</span>
          </button>
        )}

        <button
          aria-label="Open daily anime quest"
          onClick={() => {
            setIsOpen(true);
            setShowNotification(false);
          }}
          className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0B0D0C]/90 backdrop-blur-md border-2 flex items-center justify-center transition-all duration-300 group hover:scale-110 shadow-lg ${
            isCompletedToday
              ? 'border-[#10B981] text-[#34D399] hover:bg-[#10B981] hover:text-[#0C0C0C]'
              : 'border-[#F3B334] text-[#F3B334] hover:bg-[#F3B334] hover:text-[#0C0C0C] shadow-[0_0_18px_rgba(243,179,52,0.35)]'
          }`}
        >
          {!isCompletedToday && (
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#D91515] border-2 border-[#0B0D0C] animate-pulse" aria-hidden="true" />
          )}
          {isCompletedToday ? <CheckCircle size={22} /> : <Scroll size={22} className="group-hover:animate-pulse" />}
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => {
            setIsOpen(false);
            setShowNotification(true);
          }}
        >
          <div
            className="relative w-full max-w-[92vw] sm:max-w-md max-h-[90vh] overflow-y-auto overflow-x-hidden bg-[#0B0D0C]/95 backdrop-blur-2xl border border-white/15 rounded-3xl shadow-[0_0_50px_rgba(16,185,129,0.14)] animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle ambient Doomsday glow */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
              <div className="absolute -top-20 -right-20 w-44 h-44 bg-[#10B981]/10 rounded-full blur-[70px]" />
              <div className="absolute -bottom-20 -left-20 w-44 h-44 bg-[#D91515]/10 rounded-full blur-[70px]" />
            </div>

            {/* Top accent bar */}
            <div
              className={`h-1.5 w-full transition-colors duration-500 ${
                questState === 'cleared'
                  ? 'bg-gradient-to-r from-[#10B981] via-[#F3B334] to-[#10B981]'
                  : 'bg-gradient-to-r from-[#10B981] via-[#F3B334] to-[#D91515]'
              }`}
            />

            <button
              aria-label="Close daily anime quest"
              onClick={() => {
                setIsOpen(false);
                setShowNotification(true);
              }}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:bg-[#D91515] hover:border-[#D91515] flex items-center justify-center text-gray-400 hover:text-white transition-colors z-30"
            >
              <X size={18} />
            </button>

            <div className="relative z-10 p-6 sm:p-8">
              {questState === 'question' && (
                <div className="animate-fade-in mt-1">
                  <div className="pr-10 mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D91515]/15 border border-[#D91515]/30 text-[#ff6b6b] font-semibold tracking-widest uppercase text-[11px]">
                      <Scroll size={13} />
                      <span>{questionOffset === 0 ? 'Daily Quest' : 'Bonus Quest'}</span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-6 leading-snug">
                    {activeTrivia.question}
                  </h3>

                  <div className="flex flex-col gap-2.5">
                    {activeTrivia.options.map((opt, idx) => (
                      <button
                        key={opt}
                        onClick={() => handleAnswer(opt)}
                        className="group w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-sm sm:text-base text-gray-200 hover:bg-[#10B981]/10 hover:border-[#10B981]/45 hover:text-white transition-all duration-200 active:scale-[0.98]"
                      >
                        <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 group-hover:bg-[#F3B334] group-hover:text-[#0C0C0C] group-hover:border-[#F3B334] flex items-center justify-center text-xs font-mono font-bold text-gray-400 flex-shrink-0 transition-colors">
                          {optionLabels[idx]}
                        </span>
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {questState === 'wrong' && (
                <div className="py-14 flex flex-col items-center justify-center text-center animate-shake">
                  <div className="w-16 h-16 rounded-2xl bg-[#D91515]/15 border border-[#D91515]/30 flex items-center justify-center text-3xl mb-4">
                    👻
                  </div>
                  <h3 className="text-xl font-bold text-[#ff6b6b]">Wrong Answer, Senpai!</h3>
                  <p className="text-gray-400 mt-2 text-sm">Try again...</p>
                </div>
              )}

              {questState === 'cleared' && (
                <div className="py-4 sm:py-6 text-center animate-fade-in">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/30 text-[#34D399] mb-4 shadow-[0_0_25px_rgba(16,185,129,0.25)]">
                    <CheckCircle size={32} />
                  </div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#F3B334] mb-1">
                    {questionOffset === 0 ? 'Daily Challenge Complete' : 'Bonus Challenge Complete'}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-display text-white mb-2 tracking-wide">
                    {isCompletedToday && questionOffset === 0 ? 'ALREADY CLEARED!' : 'QUEST CLEARED!'}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mb-6 max-w-xs mx-auto leading-relaxed">
                    Nice job, Senpai! Jump into our community links or try another trivia question.
                  </p>

                  <div className="space-y-3">
                    <a
                      href="https://joinoac.in/links/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#D91515] hover:bg-[#F3B334] text-white hover:text-[#0C0C0C] font-semibold text-sm sm:text-base transition-all duration-300 glow-red group"
                    >
                      <ExternalLink size={18} className="group-hover:rotate-12 transition-transform" />
                      <span>Access Community Links</span>
                    </a>

                    <button
                      type="button"
                      onClick={handlePlayAnother}
                      className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-gray-300 hover:text-white text-xs sm:text-sm font-medium transition-colors"
                    >
                      <RefreshCw size={14} />
                      <span>Try Another Question</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
