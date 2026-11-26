/* BINARIO – catalogue data (from the group presentation, slides 13-19, 21) */
window.B = window.B || {};

B.ALLERGENS = {
  eggs: { it: 'Uova', en: 'Eggs', emoji: '🥚' },
  gluten: { it: 'Glutine', en: 'Gluten', emoji: '🌾' },
  milk: { it: 'Latte', en: 'Milk', emoji: '🥛' },
  crustaceans: { it: 'Crostacei', en: 'Crustaceans', emoji: '🦐' },
  soy: { it: 'Soia', en: 'Soy', emoji: '🫘' },
  nuts: { it: 'Frutta a guscio', en: 'Nuts', emoji: '🌰' },
};

// cat: first | main | dessert | counter | drink ; temp: hot | cold (locker section)
B.PRODUCTS = [
  { id: 'm01', cat: 'first', img: 'm01-pesto', price: 12.9, temp: 'hot', all: ['gluten', 'milk'], kcal: 620, p: 22, c: 78, f: 24, protein: 'veg',
    name: { en: 'Pasta with pesto, cherry tomatoes & mozzarella', it: 'Pasta al pesto, pomodorini e mozzarella' },
    ing: { en: ['Pesto', 'Cherry tomatoes', 'Mozzarella', 'Basil'], it: ['Pesto', 'Pomodorini', 'Mozzarella', 'Basilico'] } },
  { id: 'm02', cat: 'first', img: 'm02-salmon-pasta', price: 12.9, temp: 'hot', all: ['gluten'], kcal: 640, p: 30, c: 72, f: 24, protein: 'salmon', tag: 'chef',
    name: { en: 'Salmon pasta with zucchini cream', it: 'Pasta al salmone con crema di zucchine' },
    ing: { en: ['Salmon', 'Zucchini cream', 'Parsley'], it: ['Salmone', 'Crema di zucchine', 'Prezzemolo'] } },
  { id: 'm03', cat: 'first', img: 'm03-couscous', price: 12.9, temp: 'hot', all: ['gluten'], kcal: 560, p: 38, c: 64, f: 14, protein: 'chicken',
    name: { en: 'Vegetable couscous with marinated chicken', it: 'Cous cous di verdure con pollo marinato' },
    ing: { en: ['Couscous', 'Marinated chicken', 'Peppers', 'Peas'], it: ['Cous cous', 'Pollo marinato', 'Peperoni', 'Piselli'] } },
  { id: 'm04', cat: 'first', img: 'm04-black-rice', price: 12.9, temp: 'hot', all: ['crustaceans', 'soy'], kcal: 540, p: 28, c: 66, f: 18, protein: 'shrimp', tag: 'best',
    name: { en: 'Black rice with shrimp, edamame, avocado & soy sauce', it: 'Riso venere con gamberi, edamame, avocado e salsa di soia' },
    ing: { en: ['Black rice', 'Shrimp', 'Edamame', 'Avocado', 'Soy sauce'], it: ['Riso venere', 'Gamberi', 'Edamame', 'Avocado', 'Salsa di soia'] } },
  { id: 'm05', cat: 'first', img: 'm05-farro', price: 12.9, temp: 'hot', all: ['gluten'], kcal: 590, p: 34, c: 62, f: 20, protein: 'veal',
    name: { en: 'Farro with cherry tomatoes, vegetables & minced veal', it: 'Farro con pomodorini, verdure e macinato di vitello' },
    ing: { en: ['Farro', 'Cherry tomatoes', 'Vegetables', 'Minced veal'], it: ['Farro', 'Pomodorini', 'Verdure', 'Macinato di vitello'] } },
  { id: 'm06', cat: 'first', img: 'm06-udon', price: 12.9, temp: 'hot', all: ['eggs', 'gluten'], kcal: 580, p: 36, c: 70, f: 14, protein: 'chicken',
    name: { en: 'Asian-style udon with vegetables & pulled chicken', it: 'Udon all\'asiatica con verdure e pollo sfilacciato' },
    ing: { en: ['Udon', 'Vegetables', 'Pulled chicken', 'Sesame'], it: ['Udon', 'Verdure', 'Pollo sfilacciato', 'Sesamo'] } },
  { id: 'm07', cat: 'main', img: 'm07-salmon', price: 15.9, temp: 'hot', all: [], kcal: 480, p: 36, c: 18, f: 28, protein: 'salmon', tag: 'best',
    name: { en: 'Oven-baked salmon with green beans & carrots', it: 'Salmone al forno con fagiolini e carote' },
    ing: { en: ['Salmon', 'Green beans', 'Carrots'], it: ['Salmone', 'Fagiolini', 'Carote'] } },
  { id: 'm08', cat: 'main', img: 'm08-chicken', price: 15.9, temp: 'hot', all: [], kcal: 520, p: 42, c: 48, f: 14, protein: 'chicken', tag: 'chef',
    name: { en: 'Grilled chicken with sweet potatoes & vegetables', it: 'Pollo alla griglia con patate dolci e verdure' },
    ing: { en: ['Grilled chicken', 'Sweet potatoes', 'Zucchini', 'Rosemary'], it: ['Pollo alla griglia', 'Patate dolci', 'Zucchine', 'Rosmarino'] } },
  { id: 'm09', cat: 'main', img: 'm09-nuggets', price: 15.9, temp: 'hot', all: ['eggs', 'gluten'], kcal: 610, p: 34, c: 58, f: 24, protein: 'chicken',
    name: { en: 'Air-fried chicken nuggets with roasted potatoes & vegetables', it: 'Nuggets di pollo in friggitrice ad aria con patate arrosto e verdure' },
    ing: { en: ['Chicken nuggets', 'Roasted potatoes', 'Vegetables'], it: ['Nuggets di pollo', 'Patate arrosto', 'Verdure'] } },
  { id: 'm10', cat: 'main', img: 'm10-tuna', price: 15.9, temp: 'hot', all: ['gluten'], kcal: 500, p: 38, c: 46, f: 16, protein: 'tuna',
    name: { en: 'Tuna tataki with barley salad & vegetables', it: 'Tataki di tonno con insalata d\'orzo e verdure' },
    ing: { en: ['Tuna tataki', 'Barley', 'Vegetables', 'Sesame'], it: ['Tataki di tonno', 'Orzo', 'Verdure', 'Sesamo'] } },
  { id: 'm11', cat: 'main', img: 'm11-beef', price: 15.9, temp: 'hot', all: ['milk'], kcal: 460, p: 42, c: 8, f: 28, protein: 'beef',
    name: { en: 'Sliced beef with rocket & Parmesan', it: 'Tagliata di manzo con rucola e Parmigiano' },
    ing: { en: ['Sliced beef', 'Rocket', 'Parmesan'], it: ['Tagliata di manzo', 'Rucola', 'Parmigiano'] } },
  { id: 'm12', cat: 'main', img: 'm12-seabass', price: 15.9, temp: 'hot', all: [], kcal: 410, p: 34, c: 16, f: 22, protein: 'fish',
    name: { en: 'Oven-baked sea bass with seasonal vegetables', it: 'Branzino al forno con verdure di stagione' },
    ing: { en: ['Sea bass', 'Seasonal vegetables', 'Lemon'], it: ['Branzino', 'Verdure di stagione', 'Limone'] } },

  { id: 'd1', cat: 'dessert', img: 'd-tiramisu', price: 4.9, temp: 'cold', all: ['eggs', 'gluten', 'milk'], kcal: 260, p: 12, c: 28, f: 10,
    name: { en: 'Fit Tiramisù', it: 'Tiramisù Fit' } },
  { id: 'd2', cat: 'dessert', img: 'd-banana-bread', price: 4.9, temp: 'cold', all: ['eggs', 'gluten'], kcal: 240, p: 8, c: 34, f: 8,
    name: { en: 'Blueberry Banana Bread', it: 'Banana bread ai mirtilli' } },
  { id: 'd3', cat: 'dessert', img: 'd-apple-cake', price: 4.9, temp: 'cold', all: ['eggs', 'milk'], kcal: 230, p: 7, c: 32, f: 8,
    name: { en: 'Fit Apple Cake', it: 'Torta di mele Fit' } },

  { id: 'c1', cat: 'counter', img: 'c-fruit-cup', price: 4.5, temp: 'cold', all: [], kcal: 120, p: 2, c: 28, f: 0, name: { en: 'Fresh Fruit Cup', it: 'Coppa di frutta fresca' } },
  { id: 'c2', cat: 'counter', img: 'c-protein-bar', price: 3.5, temp: 'cold', all: ['nuts'], kcal: 210, p: 15, c: 20, f: 8, name: { en: 'Binario Protein Bar', it: 'Barretta proteica Binario' } },
  { id: 'c3', cat: 'counter', img: 'c-avocado-egg', price: 7.9, temp: 'cold', all: ['eggs', 'gluten'], kcal: 380, p: 16, c: 30, f: 22, name: { en: 'Avocado & Egg Toast', it: 'Toast avocado e uovo' } },
  { id: 'c4', cat: 'counter', img: 'c-avocado-salmon', price: 8.9, temp: 'cold', all: ['gluten'], kcal: 410, p: 22, c: 30, f: 22, name: { en: 'Avocado & Salmon Toast', it: 'Toast avocado e salmone' } },
  { id: 'c5', cat: 'counter', img: 'c-wrap', price: 8.9, temp: 'cold', all: ['milk', 'gluten'], kcal: 450, p: 28, c: 44, f: 16, name: { en: 'Chicken & Vegetable Wrap', it: 'Wrap pollo e verdure' } },
  { id: 'c6', cat: 'counter', img: 'c-yogurt', price: 5.5, temp: 'cold', all: ['milk', 'nuts'], kcal: 290, p: 14, c: 36, f: 9, name: { en: 'Greek Yogurt & Granola', it: 'Yogurt greco e granola' } },
  { id: 'c7', cat: 'counter', img: 'c-juice', price: 5.5, temp: 'cold', all: [], kcal: 140, p: 2, c: 32, f: 0, name: { en: 'Freshly Squeezed Juice', it: 'Spremuta fresca' } },

  { id: 'w1', cat: 'drink', kind: 'water', img: null, price: 2.0, temp: 'cold', all: [], kcal: 0, p: 0, c: 0, f: 0, name: { en: 'Still water 50cl', it: 'Acqua naturale 50cl' } },
  { id: 'w2', cat: 'drink', kind: 'water', img: null, price: 2.0, temp: 'cold', all: [], kcal: 0, p: 0, c: 0, f: 0, name: { en: 'Sparkling water 50cl', it: 'Acqua frizzante 50cl' } },
  { id: 'k1', cat: 'drink', kind: 'soft', img: 'drink-kombucha', price: 3.0, temp: 'cold', all: [], kcal: 60, p: 0, c: 14, f: 0, name: { en: 'Kombucha / soft drink', it: 'Kombucha / bibita' } },
];

B.EXTRAS = [
  { id: 'protein', name: { en: 'Extra protein', it: 'Proteina extra' }, grams: 30, price: 1.0 },
  { id: 'avocado', name: { en: 'Avocado', it: 'Avocado' }, grams: 50, price: 0.5 },
  { id: 'quinoa', name: { en: 'Quinoa', it: 'Quinoa' }, grams: 50, price: 0.5 },
  { id: 'veggies', name: { en: 'Extra vegetables', it: 'Verdure extra' }, grams: 50, price: 0.5 },
];

B.PROTEINS = [
  { id: 'orig', name: { en: 'Original', it: 'Originale' } },
  { id: 'chicken', name: { en: 'Chicken', it: 'Pollo' } },
  { id: 'salmon', name: { en: 'Salmon', it: 'Salmone' } },
  { id: 'tofu', name: { en: 'Tofu', it: 'Tofu' } },
];

// Meal deals (slide 14) – applied automatically by the pricing engine
B.DEALS = [
  { id: 'fw', f: 1, m: 0, w: 1, price: 13.9, couple: false, name: { en: 'First + Water', it: 'Primo + Acqua' } },
  { id: 'mw', f: 0, m: 1, w: 1, price: 16.9, couple: false, name: { en: 'Main + Water', it: 'Secondo + Acqua' } },
  { id: 'fmw', f: 1, m: 1, w: 1, price: 26.9, couple: false, name: { en: 'First + Main + Water', it: 'Primo + Secondo + Acqua' } },
  { id: '2f2w', f: 2, m: 0, w: 2, price: 24.9, couple: true, name: { en: '2 First + 2 Water', it: '2 Primi + 2 Acqua' } },
  { id: 'fm2w', f: 1, m: 1, w: 2, price: 27.9, couple: true, name: { en: '1 First + 1 Main + 2 Water', it: '1 Primo + 1 Secondo + 2 Acqua' } },
  { id: '2m2w', f: 0, m: 2, w: 2, price: 29.9, couple: true, name: { en: '2 Main + 2 Water', it: '2 Secondi + 2 Acqua' } },
];

// Journey Club rewards (slide 18)
B.REWARDS = [
  { id: 'juice', pts: 50, img: 'r-juice', name: { en: 'Fresh Juice', it: 'Spremuta fresca' }, desc: { en: 'One complimentary juice with your next meal.', it: 'Una spremuta in omaggio con il tuo prossimo pasto.' } },
  { id: 'cutlery', pts: 100, img: 'r-cutlery', name: { en: 'Travel Cutlery Set', it: 'Set posate da viaggio' }, desc: { en: 'Reusable BINARIO cutlery for meals on the go.', it: 'Posate riutilizzabili BINARIO per i pasti in viaggio.' } },
  { id: 'lounge', pts: 200, img: 'lounge', name: { en: 'One Lounge Pass', it: 'Un Lounge Pass' }, desc: { en: 'Lounge entry without a meal purchase.', it: 'Ingresso in lounge senza acquisto di un pasto.' } },
  { id: 'bottle', pts: 250, img: 'r-bottle', name: { en: 'BINARIO Water Bottle', it: 'Borraccia BINARIO' }, desc: { en: 'A reusable branded bottle for everyday journeys.', it: 'Una borraccia brandizzata per i viaggi di ogni giorno.' } },
  { id: 'bag', pts: 350, img: 'r-bag', name: { en: 'Insulated Travel Bag', it: 'Borsa termica da viaggio' }, desc: { en: 'Keep your meal at the right temperature while travelling.', it: 'Mantieni il pasto alla giusta temperatura durante il viaggio.' } },
];

// "Bored on the train? Scan me." quiz (slide 21/32)
B.QUIZ = [
  { q: { en: 'Which ingredient is a source of complete plant-based protein?', it: 'Quale ingrediente è una fonte di proteine vegetali complete?' },
    a: [{ en: 'Quinoa', it: 'Quinoa' }, { en: 'Rice', it: 'Riso' }, { en: 'Potato', it: 'Patata' }], ok: 0,
    why: { en: 'Quinoa contains all nine essential amino acids.', it: 'La quinoa contiene tutti e nove gli amminoacidi essenziali.' } },
  { q: { en: 'Pesto alla genovese comes from which city?', it: 'Da quale città viene il pesto alla genovese?' },
    a: [{ en: 'Naples', it: 'Napoli' }, { en: 'Genoa', it: 'Genova' }, { en: 'Bologna', it: 'Bologna' }], ok: 1,
    why: { en: 'Basil, pine nuts, Parmigiano, garlic and Ligurian olive oil.', it: 'Basilico, pinoli, Parmigiano, aglio e olio ligure.' } },
  { q: { en: 'In which year was Milano Centrale inaugurated?', it: 'In che anno è stata inaugurata Milano Centrale?' },
    a: [{ en: '1899', it: '1899' }, { en: '1931', it: '1931' }, { en: '1955', it: '1955' }], ok: 1,
    why: { en: 'It opened on 1 July 1931.', it: 'È stata inaugurata il 1° luglio 1931.' } },
  { q: { en: 'Which of these is richest in omega-3?', it: 'Quale di questi è più ricco di omega-3?' },
    a: [{ en: 'Chicken', it: 'Pollo' }, { en: 'Beef', it: 'Manzo' }, { en: 'Salmon', it: 'Salmone' }], ok: 2,
    why: { en: 'Oily fish like salmon are the best source of omega-3.', it: 'Il pesce grasso come il salmone è la fonte migliore di omega-3.' } },
  { q: { en: 'Roughly how long is the fastest Milano–Roma high-speed trip?', it: 'Quanto dura circa il viaggio AV più veloce Milano–Roma?' },
    a: [{ en: 'About 3 hours', it: 'Circa 3 ore' }, { en: 'About 4.5 hours', it: 'Circa 4 ore e mezza' }, { en: 'About 6 hours', it: 'Circa 6 ore' }], ok: 0,
    why: { en: 'Non-stop high-speed trains take just under 3 hours.', it: 'I treni AV senza fermate impiegano poco meno di 3 ore.' } },
];

// Upcoming departures from Milano Centrale, platforms 13-24 (fake, relative to now)
B.TRAINS = [
  { no: 'FR 9541', dest: 'Roma Termini', in: 50, plat: '14' },
  { no: 'Italo 8925', dest: 'Napoli Centrale', in: 65, plat: '17' },
  { no: 'FR 9733', dest: 'Venezia S. Lucia', in: 80, plat: '21' },
  { no: 'FR 9427', dest: 'Torino P. Nuova', in: 95, plat: '13' },
  { no: 'IC 653', dest: 'Genova P. Principe', in: 120, plat: '16' },
  { no: 'FR 9551', dest: 'Firenze S.M.N.', in: 150, plat: '19' },
];
