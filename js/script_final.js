/* ═══════════════════════════════════════
   FertiSmart - script.js
   Language system, navigation, recommendation engine
═══════════════════════════════════════ */

// ── LANGUAGE DATA ──
const LANG = {
  en: {
    langIndicator: '🌐 EN',
    p2title: 'Enter Field Data',
    p2sub: 'Sensor readings are auto-filled from Arduino. Fill in your crop details below.',
    sensorHead: 'Arduino Sensor Readings',
    lblN: 'Nitrogen', lblP: 'Phosphorus', lblK: 'Potassium',
    lblMoist: 'Moisture', lblTemp: 'Temperature', lblHumid: 'Humidity',
    cropHead: 'Crop Information', lblCrop: 'Crop Type', lblStage: 'Growth Stage', lblArea: 'Field Area (hectares)',
    climateHead: 'Climatic Conditions', lblSeason: 'Season', lblRain: 'Rainfall (mm)', lblRegion: 'Region / State',
    analyzeBtn: 'Analyze Now',
    p3title: 'Your Farm Scores', p3sub: 'Based on your soil readings and crop data',
    overallLabel: 'Overall Farm Score', overallDesc: 'Good — Your soil needs moderate attention',
    npkTitle: 'NPK Status', moistTitle: 'Moisture', phTitle: 'Soil pH', healthTitle: 'Soil Health', ecoTitle: 'Eco Score',
    suggestBtn: 'Get Suggestions',
    p4title: 'Recommendations', p4sub: 'Tailored for your field and crop',
    fertTitle: 'Fertilizer Recommendation', fertSub: 'Best match for your soil & crop',
    timingTitle: 'When to Apply', timingSub: 'Based on season & moisture levels',
    warnTitle: 'Warnings & Alerts', warnSub: 'Critical items to address',
    tipsTitle: 'Eco-Friendly Tips', costTitle: 'Estimated Cost',
    restartBtn: '↺ Analyze Another Field',
  },
  ta: {
    langIndicator: '🌐 தமிழ்',
    p2title: 'வயல் தரவை உள்ளிடவும்',
    p2sub: 'Arduino சென்சார் தரவு தானாக நிரப்பப்படும். பயிர் விவரங்களை கீழே பூர்த்தி செய்யுங்கள்.',
    sensorHead: 'Arduino சென்சார் அளவீடுகள்',
    lblN: 'நைட்ரஜன்', lblP: 'பாஸ்பரஸ்', lblK: 'பொட்டாசியம்',
    lblMoist: 'ஈரப்பதம்', lblTemp: 'வெப்பநிலை', lblHumid: 'ஆவியிப்பு',
    cropHead: 'பயிர் தகவல்', lblCrop: 'பயிர் வகை', lblStage: 'வளர்ச்சி நிலை', lblArea: 'வயல் பரப்பு (ஹெக்டேர்)',
    climateHead: 'காலநிலை தகவல்', lblSeason: 'பருவகாலம்', lblRain: 'மழை அளவு (மிமீ)', lblRegion: 'மாவட்டம் / மாநிலம்',
    analyzeBtn: 'பகுப்பாய்வு செய்',
    p3title: 'உங்கள் வயல் மதிப்பெண்கள்', p3sub: 'மண் அளவீடுகள் மற்றும் பயிர் தரவு அடிப்படையில்',
    overallLabel: 'மொத்த வயல் மதிப்பெண்', overallDesc: 'நல்லது — மண்ணுக்கு மிதமான கவனிப்பு தேவை',
    npkTitle: 'NPK நிலை', moistTitle: 'ஈரப்பதம்', phTitle: 'மண் pH', healthTitle: 'மண் ஆரோக்கியம்', ecoTitle: 'சுற்றுச்சூழல் மதிப்பு',
    suggestBtn: 'பரிந்துரைகளை பெறவும்',
    p4title: 'பரிந்துரைகள்', p4sub: 'உங்கள் வயலுக்கு ஏற்றவாறு',
    fertTitle: 'உர பரிந்துரை', fertSub: 'உங்கள் மண்ணுக்கு சிறந்த தேர்வு',
    timingTitle: 'எப்போது இடவேண்டும்', timingSub: 'பருவகாலம் மற்றும் ஈரப்பதம் அடிப்படையில்',
    warnTitle: 'எச்சரிக்கைகள்', warnSub: 'கவனிக்க வேண்டியவை',
    tipsTitle: 'சூழல் நட்பு குறிப்புகள்', costTitle: 'மதிப்பிடப்பட்ட செலவு',
    restartBtn: '↺ வேறொரு வயலை பகுப்பாய்வு செய்',
  },
  hi: {
    langIndicator: '🌐 हिंदी',
    p2title: 'खेत डेटा दर्ज करें',
    p2sub: 'Arduino सेंसर डेटा स्वतः भरा जाएगा। फसल की जानकारी नीचे भरें।',
    sensorHead: 'Arduino सेंसर रीडिंग',
    lblN: 'नाइट्रोजन', lblP: 'फॉस्फोरस', lblK: 'पोटेशियम',
    lblMoist: 'नमी', lblTemp: 'तापमान', lblHumid: 'आर्द्रता',
    cropHead: 'फसल जानकारी', lblCrop: 'फसल का प्रकार', lblStage: 'विकास अवस्था', lblArea: 'खेत क्षेत्र (हेक्टेयर)',
    climateHead: 'जलवायु परिस्थितियाँ', lblSeason: 'मौसम', lblRain: 'वर्षा (मिमी)', lblRegion: 'क्षेत्र / राज्य',
    analyzeBtn: 'अभी विश्लेषण करें',
    p3title: 'आपके खेत के अंक', p3sub: 'मिट्टी की रीडिंग और फसल डेटा के आधार पर',
    overallLabel: 'कुल खेत अंक', overallDesc: 'अच्छा — मिट्टी को मध्यम देखभाल चाहिए',
    npkTitle: 'NPK स्थिति', moistTitle: 'नमी', phTitle: 'मिट्टी pH', healthTitle: 'मिट्टी स्वास्थ्य', ecoTitle: 'पर्यावरण स्कोर',
    suggestBtn: 'सुझाव प्राप्त करें',
    p4title: 'सिफारिशें', p4sub: 'आपके खेत के अनुसार',
    fertTitle: 'उर्वरक सिफारिश', fertSub: 'आपकी मिट्टी के लिए सर्वश्रेष्ठ',
    timingTitle: 'कब लगाएं', timingSub: 'मौसम और नमी के आधार पर',
    warnTitle: 'चेतावनियाँ', warnSub: 'ध्यान देने योग्य बातें',
    tipsTitle: 'पर्यावरण अनुकूल सुझाव', costTitle: 'अनुमानित लागत',
    restartBtn: '↺ दूसरे खेत का विश्लेषण करें',
  },
  te: {
    langIndicator: '🌐 తెలుగు',
    p2title: 'పొలం డేటా నమోదు చేయండి',
    p2sub: 'Arduino సెన్సర్ డేటా స్వయంచాలకంగా నింపబడుతుంది. పంట వివరాలు దిగువన నమోదు చేయండి.',
    sensorHead: 'Arduino సెన్సర్ రీడింగులు',
    lblN: 'నత్రజని', lblP: 'భాస్వరం', lblK: 'పొటాషియం',
    lblMoist: 'తేమ', lblTemp: 'ఉష్ణోగ్రత', lblHumid: 'ఆర్ద్రత',
    cropHead: 'పంట సమాచారం', lblCrop: 'పంట రకం', lblStage: 'వృద్ధి దశ', lblArea: 'పొలం విస్తీర్ణం (హెక్టార్లు)',
    climateHead: 'వాతావరణ పరిస్థితులు', lblSeason: 'ఋతువు', lblRain: 'వర్షపాతం (మిమీ)', lblRegion: 'ప్రాంతం / రాష్ట్రం',
    analyzeBtn: 'ఇప్పుడు విశ్లేషించు',
    p3title: 'మీ పొలం స్కోర్లు', p3sub: 'మట్టి రీడింగులు మరియు పంట డేటా ఆధారంగా',
    overallLabel: 'మొత్తం పొలం స్కోర్', overallDesc: 'మంచిది — మట్టికి మధ్యస్థ శ్రద్ధ అవసరం',
    npkTitle: 'NPK స్థితి', moistTitle: 'తేమ', phTitle: 'మట్టి pH', healthTitle: 'మట్టి ఆరోగ్యం', ecoTitle: 'పర్యావరణ స్కోర్',
    suggestBtn: 'సూచనలు పొందండి',
    p4title: 'సిఫార్సులు', p4sub: 'మీ పొలానికి అనుగుణంగా',
    fertTitle: 'ఎరువు సిఫార్సు', fertSub: 'మీ మట్టికి అనుకూలమైన ఎంపిక',
    timingTitle: 'ఎప్పుడు వేయాలి', timingSub: 'ఋతువు మరియు తేమ ఆధారంగా',
    warnTitle: 'హెచ్చరికలు', warnSub: 'శ్రద్ధ వహించవలసిన అంశాలు',
    tipsTitle: 'పర్యావరణ సూచనలు', costTitle: 'అంచనా వ్యయం',
    restartBtn: '↺ మరొక పొలం విశ్లేషించండి',
  },
  ml: {
    langIndicator: '🌐 മലയാളം',
    p2title: 'ഫീൽഡ് ഡേറ്റ നൽകുക',
    p2sub: 'Arduino സെൻസർ ഡേറ്റ സ്വയം പൂരിപ്പിക്കപ്പെടും. വിള വിവരങ്ങൾ താഴെ നൽകുക.',
    sensorHead: 'Arduino സെൻസർ റീഡിംഗുകൾ',
    lblN: 'നൈട്രജൻ', lblP: 'ഫോസ്ഫറസ്', lblK: 'പൊട്ടാസ്യം',
    lblMoist: 'ഈർപ്പം', lblTemp: 'താപനില', lblHumid: 'ആർദ്രത',
    cropHead: 'വിള വിവരം', lblCrop: 'വിളയുടെ തരം', lblStage: 'വളർച്ചാ ഘട്ടം', lblArea: 'ഫീൽഡ് വിസ്തൃതി (ഹെക്ടർ)',
    climateHead: 'കാലാവസ്ഥ വിവരം', lblSeason: 'ഋതു', lblRain: 'മഴ (മിമി)', lblRegion: 'പ്രദേശം / സംസ്ഥാനം',
    analyzeBtn: 'ഇപ്പോൾ വിശകലനം ചെയ്യുക',
    p3title: 'നിങ്ങളുടെ ഫാം സ്കോറുകൾ', p3sub: 'മണ്ണ് റീഡിംഗുകളും വിള ഡേറ്റയും അടിസ്ഥാനമാക്കി',
    overallLabel: 'മൊത്തം ഫാം സ്കോർ', overallDesc: 'നല്ലത് — മണ്ണിന് മിതമായ ശ്രദ്ധ ആവശ്യമാണ്',
    npkTitle: 'NPK നില', moistTitle: 'ഈർപ്പം', phTitle: 'മണ്ണ് pH', healthTitle: 'മണ്ണ് ആരോഗ്യം', ecoTitle: 'പരിസ്ഥിതി സ്കോർ',
    suggestBtn: 'നിർദ്ദേശങ്ങൾ നേടുക',
    p4title: 'ശുപാർശകൾ', p4sub: 'നിങ്ങളുടെ ഭൂമിക്ക് അനുയോജ്യം',
    fertTitle: 'വളം ശുപാർശ', fertSub: 'നിങ്ങളുടെ മണ്ണിന് അനുകൂലമായ തിരഞ്ഞെടുപ്പ്',
    timingTitle: 'എപ്പോൾ ഇടണം', timingSub: 'ഋതുവും ഈർപ്പവും അടിസ്ഥാനമാക്കി',
    warnTitle: 'മുന്നറിയിപ്പുകൾ', warnSub: 'ശ്രദ്ധിക്കേണ്ട കാര്യങ്ങൾ',
    tipsTitle: 'പരിസ്ഥിതി ഉപദേശങ്ങൾ', costTitle: 'ഏകദേശ ചെലവ്',
    restartBtn: '↺ മറ്റൊരു ഭൂമി വിശകലനം ചെയ്യുക',
  }
};

let currentLang = 'en';

function selectLang(lang, el) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn, .lang-btn-full').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}

function applyLang(lang) {
  const L = LANG[lang];
  if (!L) return;
  const s = (id, txt) => { const el = document.getElementById(id); if(el) el.textContent = txt; };
  s('lang-indicator', L.langIndicator);
  s('lang-ind-3', L.langIndicator);
  s('lang-ind-4', L.langIndicator);
  s('p2-title', L.p2title); s('p2-sub', L.p2sub);
  s('sensor-head', L.sensorHead);
  s('lbl-n', L.lblN); s('lbl-p', L.lblP); s('lbl-k', L.lblK);
  s('lbl-moist', L.lblMoist); s('lbl-temp', L.lblTemp); s('lbl-humid', L.lblHumid);
  s('crop-head', L.cropHead); s('lbl-crop', L.lblCrop); s('lbl-stage', L.lblStage); s('lbl-area', L.lblArea);
  s('climate-head', L.climateHead); s('lbl-season', L.lblSeason); s('lbl-rain', L.lblRain); s('lbl-region', L.lblRegion);
  s('analyze-btn-txt', L.analyzeBtn);
  s('p3-title', L.p3title); s('p3-sub', L.p3sub);
  s('overall-label', L.overallLabel); s('overall-desc', L.overallDesc);
  s('npk-title', L.npkTitle); s('moist-title', L.moistTitle); s('ph-title', L.phTitle);
  s('health-title', L.healthTitle); s('eco-title', L.ecoTitle);
  s('suggest-btn-txt', L.suggestBtn);
  s('p4-title', L.p4title); s('p4-sub', L.p4sub);
  s('fert-title', L.fertTitle); s('fert-sub', L.fertSub);
  s('timing-title', L.timingTitle); s('timing-sub', L.timingSub);
  s('warn-title', L.warnTitle); s('warn-sub', L.warnSub);
  s('tips-title', L.tipsTitle); s('cost-title', L.costTitle);
  s('restart-btn', L.restartBtn);
}

// ── NAVIGATION ──
function goTo(n) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('p' + n).classList.add('active');
  window.scrollTo(0,0);
  applyLang(currentLang);
}

function goToScores() {
  const crop = document.getElementById('inp-crop').value;
  const stage = document.getElementById('inp-stage').value;
  const area = document.getElementById('inp-area').value;
  if (!crop || !stage || !area) {
    alert('Please fill in Crop Type, Growth Stage, and Field Area.');
    return;
  }

  document.getElementById('loader').classList.add('visible');
  document.getElementById('loader-msg').textContent = 'Processing sensor data...';

  setTimeout(() => {
    computeRecommendation(crop, stage, parseFloat(area));
    document.getElementById('loader').classList.remove('visible');
    goTo(3);
  }, 2000);
}

// ── RECOMMENDATION ENGINE ──
const cropData = {
  // Cereals & Grains
  rice:        { N:100, P:55,  K:65,  fert:'NPK 15-15-15 Compound',       price:20, eco:78 },
  wheat:       { N:120, P:60,  K:50,  fert:'Urea 46-0-0 + SSP 16%',       price:18, eco:72 },
  maize:       { N:140, P:65,  K:80,  fert:'NPK 20-10-10 Complex',         price:22, eco:75 },
  jowar:       { N:80,  P:40,  K:40,  fert:'NPK 17-17-17 Compound',        price:19, eco:80 },
  bajra:       { N:90,  P:45,  K:45,  fert:'Urea + DAP 18-46-0',           price:17, eco:79 },
  ragi:        { N:60,  P:30,  K:50,  fert:'NPK 14-35-14 Compound',        price:18, eco:82 },
  barley:      { N:80,  P:40,  K:40,  fert:'NPK 12-32-16 + Urea',          price:17, eco:77 },
  oats:        { N:70,  P:35,  K:35,  fert:'NPK 15-15-15 Compound',        price:18, eco:80 },
  // Pulses
  chickpea:    { N:25,  P:55,  K:40,  fert:'SSP 16% + MOP 60%',            price:16, eco:88 },
  pigeonpea:   { N:20,  P:50,  K:30,  fert:'DAP 18-46-0 + Potash',         price:17, eco:87 },
  blackgram:   { N:25,  P:50,  K:35,  fert:'SSP + MOP Blend',              price:15, eco:89 },
  greengram:   { N:20,  P:45,  K:30,  fert:'DAP 18-46-0 Starter',          price:15, eco:90 },
  lentil:      { N:25,  P:50,  K:30,  fert:'SSP 16% + Urea Minimal',       price:14, eco:88 },
  kidneybeans: { N:30,  P:55,  K:40,  fert:'NPK 10-26-26 + Rhizobium',     price:18, eco:86 },
  horsegram:   { N:18,  P:40,  K:25,  fert:'SSP 16% Minimal Dose',         price:13, eco:92 },
  // Oilseeds
  groundnut:   { N:25,  P:50,  K:60,  fert:'Gypsum + DAP 18-46-0',         price:20, eco:83 },
  mustard:     { N:100, P:45,  K:40,  fert:'Urea + SSP + MOP Blend',       price:17, eco:74 },
  sunflower:   { N:90,  P:60,  K:60,  fert:'NPK 12-32-16 Compound',        price:21, eco:76 },
  soybean:     { N:30,  P:60,  K:40,  fert:'DAP 18-46-0 + Potash',         price:20, eco:82 },
  sesame:      { N:45,  P:30,  K:30,  fert:'NPK 15-15-15 Low Dose',        price:16, eco:84 },
  castor:      { N:80,  P:40,  K:40,  fert:'Urea + SSP Blend',             price:18, eco:77 },
  linseed:     { N:50,  P:30,  K:20,  fert:'NPK 10-26-26 Starter',         price:15, eco:81 },
  safflower:   { N:60,  P:30,  K:30,  fert:'Urea + SSP Minimal',           price:15, eco:80 },
  // Cash Crops
  sugarcane:   { N:160, P:80,  K:110, fert:'NPK 15-7-28 + Micronutrients', price:25, eco:65 },
  cotton:      { N:100, P:55,  K:65,  fert:'NPK 18-18-18 Balanced',        price:23, eco:70 },
  jute:        { N:70,  P:30,  K:30,  fert:'Urea + SSP Blend',             price:16, eco:75 },
  tobacco:     { N:90,  P:30,  K:120, fert:'Low-N High-K Special Blend',   price:22, eco:60 },
  // Vegetables
  tomato:      { N:120, P:60,  K:100, fert:'NPK 19-19-19 + CaNO3',         price:28, eco:72 },
  potato:      { N:150, P:100, K:150, fert:'NPK 10-26-26 + Urea',          price:26, eco:68 },
  onion:       { N:100, P:50,  K:80,  fert:'NPK 15-15-15 + Sulphur',       price:24, eco:73 },
  brinjal:     { N:100, P:50,  K:80,  fert:'NPK 17-17-17 Compound',        price:23, eco:74 },
  cauliflower: { N:120, P:60,  K:80,  fert:'NPK 19-19-19 + Boron',         price:27, eco:71 },
  cabbage:     { N:110, P:55,  K:75,  fert:'NPK 15-15-15 + CaNO3',         price:25, eco:72 },
  carrot:      { N:80,  P:60,  K:80,  fert:'NPK 12-32-16 + Potash',        price:24, eco:76 },
  spinach:     { N:80,  P:40,  K:60,  fert:'Urea + SSP Blend',             price:20, eco:80 },
  okra:        { N:80,  P:40,  K:60,  fert:'NPK 15-15-15 Compound',        price:22, eco:78 },
  bittergourd: { N:70,  P:40,  K:60,  fert:'NPK 13-0-45 + DAP',            price:21, eco:79 },
  pumpkin:     { N:80,  P:50,  K:70,  fert:'NPK 15-15-15 + Compost',       price:20, eco:80 },
  // Fruits
  mango:       { N:100, P:50,  K:100, fert:'NPK 8-8-16 Fruit Special',     price:30, eco:74 },
  banana:      { N:200, P:60,  K:300, fert:'NPK 13-0-45 + Urea Heavy',     price:28, eco:66 },
  coconut:     { N:100, P:40,  K:200, fert:'NPK 12-12-17 + Mg Blend',      price:26, eco:75 },
  papaya:      { N:120, P:60,  K:120, fert:'NPK 15-15-15 + Micronutrients',price:27, eco:73 },
  guava:       { N:80,  P:40,  K:80,  fert:'NPK 10-10-10 Orchard Blend',   price:24, eco:78 },
  pomegranate: { N:80,  P:40,  K:80,  fert:'NPK 12-6-22 Fruit Special',    price:29, eco:76 },
  grapes:      { N:90,  P:45,  K:90,  fert:'NPK 15-5-30 Vine Special',     price:32, eco:72 },
  watermelon:  { N:80,  P:40,  K:80,  fert:'NPK 15-15-15 + CaNO3',         price:22, eco:76 },
  // Spices
  turmeric:    { N:120, P:60,  K:120, fert:'NPK 15-15-15 + Zinc Sulphate', price:26, eco:74 },
  ginger:      { N:100, P:50,  K:100, fert:'NPK 15-15-15 + Organic Matter',price:27, eco:75 },
  chilli:      { N:100, P:50,  K:80,  fert:'NPK 17-17-17 + CaNO3',         price:25, eco:73 },
  garlic:      { N:100, P:50,  K:80,  fert:'NPK 15-15-15 + Sulphur',       price:24, eco:74 },
  cardamom:    { N:60,  P:30,  K:60,  fert:'NPK 10-10-10 + Shade Compost', price:35, eco:82 },
  blackpepper: { N:60,  P:30,  K:60,  fert:'NPK 10-10-10 Vine Blend',      price:33, eco:81 },
  coriander:   { N:60,  P:30,  K:30,  fert:'Urea + SSP Minimal',           price:18, eco:83 },
  cumin:       { N:40,  P:20,  K:20,  fert:'DAP 18-46-0 Starter Dose',     price:17, eco:85 },
  // Plantation
  tea:         { N:150, P:30,  K:60,  fert:'NPK 30-10-10 Tea Special',     price:35, eco:70 },
  coffee:      { N:100, P:40,  K:80,  fert:'NPK 15-15-15 + Mg Blend',      price:34, eco:72 },
  rubber:      { N:80,  P:30,  K:60,  fert:'NPK 10-10-10 + Mg Blend',      price:30, eco:73 },
};

const stageMult = { seedling:0.5, vegetative:1.0, flowering:0.8, fruiting:0.6, harvest:0.3 };

function computeRecommendation(crop, stage, area) {
  const N=42, P=28, K=65, moisture=65, ph=6.8;
  const cd = cropData[crop] || cropData.rice;
  const mult = stageMult[stage] || 1.0;

  const nDef = Math.max(0, cd.N - N);
  const pDef = Math.max(0, cd.P - P);
  const kDef = Math.max(0, cd.K - K);
  let dose = Math.max(50, Math.min((nDef + pDef + kDef) * 0.75 * mult, 200));
  const totalDose = (dose * area).toFixed(0);
  const cost = Math.round(dose * area * cd.price);

  let eco = cd.eco;
  if (ph < 5.5 || ph > 7.5) eco -= 8;
  if (moisture > 80) eco -= 5;
  eco = Math.max(40, Math.min(eco, 100));

  const overall = Math.round((eco + (K > 50 ? 80:50) + (moisture > 40 && moisture < 80 ? 85:60)) / 3);
  const grade = overall >= 85 ? 'A' : overall >= 75 ? 'B+' : overall >= 65 ? 'B' : overall >= 55 ? 'C+' : 'C';

  // Update score page
  document.getElementById('overall-score').textContent = overall;
  document.getElementById('overall-grade').textContent = 'Grade ' + grade;
  const offset = 326 - (326 * overall / 100);
  document.getElementById('overall-ring-circle').style.strokeDashoffset = offset;

  // Update suggestion page
  document.getElementById('fert-name').textContent = cd.fert;
  document.getElementById('fert-desc').textContent = `Balanced nutrition · ${crop.charAt(0).toUpperCase()+crop.slice(1)} · ${stage} stage`;
  document.getElementById('dose-per-ha').textContent = dose.toFixed(0);
  document.getElementById('dose-total').textContent = totalDose;
  document.getElementById('cost-val').textContent = cost.toLocaleString('en-IN');
  document.getElementById('cost-note').textContent = `For ${totalDose} kg of ${cd.fert} at approx. ₹${cd.price}/kg`;

  if (nDef > 20) {
    document.getElementById('warn1').textContent = `Nitrogen critically low (${N} kg/ha). Add urea supplement within 72 hours.`;
  }
}
// ═══════════════════════════════════════
//   LIVE SENSOR FETCHING FROM ARDUINO

// ═══════════════════════════════════════════════════
//   LIVE SENSOR FETCHING FROM ESP32 via THINGSPEAK
//   ESP32 sends data to ThingSpeak every 15 seconds
//   Website reads it from ThingSpeak API
//
//   ⚠️  AFTER creating ThingSpeak channel,
//   replace these 2 values:
// ═══════════════════════════════════════════════════

const THINGSPEAK_CHANNEL_ID = '3293600';   // ← paste your channel ID here
const THINGSPEAK_READ_KEY   = '5YIVVRBV9YFPD4BD'; // ← paste your read API key here

let sensorData = { N:42, P:28, K:65, moisture:65, temperature:28, humidity:72, connected:false };

function fetchSensors() {
  const url = `https://api.thingspeak.com/channels/${THINGSPEAK_CHANNEL_ID}/feeds/last.json?api_key=${THINGSPEAK_READ_KEY}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      // ThingSpeak fields map:
      // field1=N, field2=P, field3=K, field4=moisture, field5=temperature, field6=humidity
      sensorData = {
        N:           parseFloat(data.field1) || 0,
        P:           parseFloat(data.field2) || 0,
        K:           parseFloat(data.field3) || 0,
        moisture:    parseFloat(data.field4) || 0,
        temperature: parseFloat(data.field5) || 0,
        humidity:    parseFloat(data.field6) || 0,
        connected:   true
      };

      // Update sensor tiles on Page 2
      const set = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      set('val-n',     Math.round(sensorData.N));
      set('val-p',     Math.round(sensorData.P));
      set('val-k',     Math.round(sensorData.K));
      set('val-moist', Math.round(sensorData.moisture));
      set('val-temp',  sensorData.temperature.toFixed(1));
      set('val-humid', Math.round(sensorData.humidity));

      // Show connected status
      const statusEl = document.getElementById('sensor-status');
      if (statusEl) {
        statusEl.textContent = '● ESP32 Connected';
        statusEl.style.color = '#52b788';
      }
    })
    .catch(() => {
      // ThingSpeak not set up yet — show demo values
      const set = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      set('val-n',     42);
      set('val-p',     28);
      set('val-k',     65);
      set('val-moist', 65);
      set('val-temp',  28);
      set('val-humid', 72);

      const statusEl = document.getElementById('sensor-status');
      if (statusEl) {
        statusEl.textContent = '● Demo Mode';
        statusEl.style.color = '#f4a261';
      }
    });
}

// Also update computeRecommendation to use live sensor data
const _origCompute = computeRecommendation;
computeRecommendation = function(crop, stage, area) {
  const cd = cropData[crop] || cropData.rice;
  const mult = stageMult[stage] || 1.0;

  // Use live sensor values if available
  const N        = sensorData.N        || 42;
  const P        = sensorData.P        || 28;
  const K        = sensorData.K        || 65;
  const moisture = sensorData.moisture || 65;
  const ph       = 6.8;

  const nDef = Math.max(0, cd.N - N);
  const pDef = Math.max(0, cd.P - P);
  const kDef = Math.max(0, cd.K - K);
  let dose = Math.max(50, Math.min((nDef + pDef + kDef) * 0.75 * mult, 200));
  const totalDose = (dose * area).toFixed(0);
  const cost = Math.round(dose * area * cd.price);

  let eco = cd.eco;
  if (ph < 5.5 || ph > 7.5) eco -= 8;
  if (moisture > 80) eco -= 5;
  eco = Math.max(40, Math.min(eco, 100));

  const overall = Math.round((eco + (K > 50 ? 80:50) + (moisture > 40 && moisture < 80 ? 85:60)) / 3);
  const grade = overall >= 85 ? 'A' : overall >= 75 ? 'B+' : overall >= 65 ? 'B' : overall >= 55 ? 'C+' : 'C';

  document.getElementById('overall-score').textContent = overall;
  document.getElementById('overall-grade').textContent = 'Grade ' + grade;
  const offset = 326 - (326 * overall / 100);
  document.getElementById('overall-ring-circle').style.strokeDashoffset = offset;

  document.getElementById('fert-name').textContent = cd.fert;
  document.getElementById('fert-desc').textContent = `Balanced nutrition · ${crop.charAt(0).toUpperCase()+crop.slice(1)} · ${stage} stage`;
  document.getElementById('dose-per-ha').textContent = dose.toFixed(0);
  document.getElementById('dose-total').textContent = totalDose;
  document.getElementById('cost-val').textContent = cost.toLocaleString('en-IN');
  document.getElementById('cost-note').textContent = `For ${totalDose} kg of ${cd.fert} at approx. ₹${cd.price}/kg`;

  if (nDef > 20) {
    document.getElementById('warn1').textContent = `Nitrogen critically low (${Math.round(N)} kg/ha). Add urea supplement within 72 hours.`;
  }
};

// Fetch immediately + every 15 seconds (ThingSpeak updates every 15s)
fetchSensors();
setInterval(fetchSensors, 15000);
