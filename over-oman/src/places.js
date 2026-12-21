import {fuelPlaces} from './fuel-stations.js';
// Named places, and the guided flights that link them.
//
// kind: city, town, peak, coast, desert, island, sea
// rank 1 shows from far away; rank 3 only when close.
// elev (peaks only) is the published summit height in metres.

import { branches } from './branch-directory.js?v=24';
const muscatSites = [
  { id: 'gobra', name: 'Bella Bathwares · Gobra', ar: 'بيلا الغبرة', lat: 23.5985234, lon: 58.3873937, bearing: 184 },
  { id: 'mabellah', name: 'Bella Bathwares · Mabellah', ar: 'بيلا المعبيلة', lat: 23.649679, lon: 58.0934382, bearing: 62 },
  { id: 'avenues', name: 'Oman Avenues Mall', ar: 'عُمان أفنيوز مول', lat: 23.5897627, lon: 58.4108156, bearing: 79 },
  { id: 'lulu', name: 'LuLu Hypermarket · Bausher', ar: 'اللولو هايبرماركت بوشر', lat: 23.5911767, lon: 58.4111672, bearing: 169 },
  { id: 'nesto', name: 'Nesto · Ruwi', ar: 'نستو روي', lat: 23.5939705, lon: 58.5453598, bearing: 180, aliases: 'Way 3729 سكة ٣٧٢٩' },
  { id: 'museum', name: "Oman Children's Museum", ar: 'متحف الطفل', lat: 23.6156096, lon: 58.4809624, bearing: 14 },
  { id: 'qurm', name: 'Qurum Natural Park', ar: 'حديقة القرم الطبيعية', lat: 23.617583, lon: 58.4889505, bearing: 5 },
].map(p=>({...p,kind:"landmark",rank:3,searchOnly:['gobra','mabellah','nesto','lulu'].includes(p.id)}));

export const PLACES = [
  ...muscatSites,
  ...branches,
  ...fuelPlaces,
  { id: 'muscat', name: 'Muscat', ar: 'مسقط', lat: 23.6139, lon: 58.5922, kind: 'city', rank: 1, note: 'The capital, squeezed between dark volcanic hills and the Gulf of Oman.' },
  { id: 'muttrah', name: 'Muttrah', ar: 'مطرح', lat: 23.6200, lon: 58.5650, kind: 'town', rank: 2, note: 'The old harbour and its corniche, with the souq just behind the seafront.' },
  { id: 'seeb', name: 'Seeb', ar: 'السيب', lat: 23.6700, lon: 58.1890, kind: 'town', rank: 3 },
  { id: 'qantab', name: 'Bandar Jissah', ar: 'بندر الجصة', lat: 23.5530, lon: 58.6490, kind: 'coast', rank: 3 },
  { id: 'khayran', name: 'Bandar Khayran', ar: 'بندر الخيران', lat: 23.5170, lon: 58.7330, kind: 'coast', rank: 2, note: 'A maze of sheltered inlets and small islands east of the capital.' },
  { id: 'sifah', name: 'As Sifah', ar: 'السيفة', lat: 23.4160, lon: 58.7890, kind: 'coast', rank: 3 },
  { id: 'quriyat', name: 'Quriyat', ar: 'قريات', lat: 23.2630, lon: 58.9130, kind: 'town', rank: 3 },
  { id: 'bimmah', name: 'Bimmah Sinkhole', ar: 'هوية نجم', lat: 23.0360, lon: 59.0720, kind: 'coast', rank: 2, note: 'A collapsed limestone cavern filled with turquoise water, a short walk from the sea.' },
  { id: 'wadishab', name: 'Wadi Shab', ar: 'وادي شاب', lat: 22.8390, lon: 59.2450, kind: 'coast', rank: 2, note: 'A narrow gorge that opens straight onto the coast road.' },
  { id: 'sur', name: 'Sur', ar: 'صور', lat: 22.5667, lon: 59.5289, kind: 'city', rank: 1, note: 'A seafaring town on a lagoon, long known for building wooden dhows.' },
  { id: 'rashadd', name: 'Ras al Hadd', ar: 'رأس الحد', lat: 22.5330, lon: 59.7980, kind: 'coast', rank: 2, note: 'Where the Gulf of Oman meets the Arabian Sea, at the eastern corner of Arabia.' },
  { id: 'rasjinz', name: 'Ras al Jinz', ar: 'رأس الجنز', lat: 22.4240, lon: 59.8290, kind: 'coast', rank: 3, note: 'Green turtles come ashore to nest on these beaches.' },
  { id: 'banikhalid', name: 'Wadi Bani Khalid', ar: 'وادي بني خالد', lat: 22.6160, lon: 59.0940, kind: 'town', rank: 3 },
  { id: 'ibra', name: 'Ibra', ar: 'إبراء', lat: 22.6900, lon: 58.5330, kind: 'town', rank: 3 },
  { id: 'sands', name: 'Sharqiyah Sands', ar: 'رمال الشرقية', lat: 21.9500, lon: 58.8000, kind: 'desert', rank: 1, note: 'Long ridges of red sand running north to south, also known as the Wahiba Sands.' },
  { id: 'masirah', name: 'Masirah Island', ar: 'جزيرة مصيرة', lat: 20.4500, lon: 58.8000, kind: 'island', rank: 1, note: 'Oman’s largest island, low and windswept, off the Arabian Sea coast.' },
  { id: 'hikman', name: 'Bar al Hikman', ar: 'بر الحكمان', lat: 20.5500, lon: 58.3800, kind: 'coast', rank: 2, note: 'Salt flats and shallow lagoons that fill with migrating wading birds.' },
  { id: 'duqm', name: 'Duqm', ar: 'الدقم', lat: 19.6600, lon: 57.7000, kind: 'town', rank: 2 },
  { id: 'nizwa', name: 'Nizwa', ar: 'نزوى', lat: 22.9330, lon: 57.5330, kind: 'city', rank: 1, note: 'The old capital of the interior, an oasis town below the Hajar Mountains.' },
  { id: 'bahla', name: 'Bahla', ar: 'بهلاء', lat: 22.9640, lon: 57.3010, kind: 'town', rank: 2, note: 'A walled oasis with a mud-brick fort on the World Heritage list.' },
  { id: 'alhamra', name: 'Al Hamra', ar: 'الحمراء', lat: 23.1170, lon: 57.2830, kind: 'town', rank: 2, note: 'An old mud-brick town at the foot of Jebel Shams.' },
  { id: 'shams', name: 'Jebel Shams', ar: 'جبل شمس', lat: 23.2370, lon: 57.2640, kind: 'peak', rank: 1, elev: 3009, note: 'The highest mountain in Oman, a little over 3,000 metres. Its name means Mountain of the Sun.' },
  { id: 'ghul', name: 'Wadi Ghul', ar: 'وادي غول', lat: 23.2020, lon: 57.2000, kind: 'canyon', rank: 2, note: 'The gorge below Jebel Shams, about a kilometre deep and often called the Grand Canyon of Arabia.' },
  { id: 'akhdar', name: 'Jebel Akhdar', ar: 'الجبل الأخضر', lat: 23.0730, lon: 57.6550, kind: 'peak', rank: 1, note: 'The Green Mountain: a high plateau of terraced villages, roses and pomegranates.' },
  { id: 'rustaq', name: 'Rustaq', ar: 'الرستاق', lat: 23.3910, lon: 57.4240, kind: 'town', rank: 2 },
  { id: 'nakhal', name: 'Nakhal', ar: 'نخل', lat: 23.3950, lon: 57.8290, kind: 'town', rank: 3 },
  { id: 'sohar', name: 'Sohar', ar: 'صحار', lat: 24.3420, lon: 56.7300, kind: 'city', rank: 1, note: 'An ancient port on the Batinah coast.' },
  { id: 'ibri', name: 'Ibri', ar: 'عبري', lat: 23.2250, lon: 56.5160, kind: 'town', rank: 2 },
  { id: 'buraimi', name: 'Al Buraimi', ar: 'البريمي', lat: 24.2510, lon: 55.7930, kind: 'town', rank: 2 },
  { id: 'khasab', name: 'Khasab', ar: 'خصب', lat: 26.1800, lon: 56.2470, kind: 'city', rank: 1, note: 'The main town of Musandam, on a bay ringed by bare limestone mountains.' },
  { id: 'khorsham', name: 'Khor ash Sham', ar: 'خور شم', lat: 26.2000, lon: 56.4000, kind: 'coast', rank: 1, note: 'The longest of Musandam’s drowned valleys, a sea inlet walled in by cliffs.' },
  { id: 'harim', name: 'Jebel Harim', ar: 'جبل حارم', lat: 25.9750, lon: 56.2320, kind: 'peak', rank: 2, elev: 2087, note: 'The highest point of Musandam.' },
  { id: 'kumzar', name: 'Kumzar', ar: 'كمزار', lat: 26.3370, lon: 56.4090, kind: 'town', rank: 3, note: 'A village reached by sea, at the very tip of the peninsula.' },
  { id: 'hormuz', name: 'Strait of Hormuz', ar: 'مضيق هرمز', lat: 26.5500, lon: 56.5000, kind: 'sea', rank: 1 },
  { id: 'dibba', name: 'Dibba', ar: 'دبا', lat: 25.6190, lon: 56.2630, kind: 'town', rank: 3 },
  { id: 'daymaniyat', name: 'Daymaniyat Islands', ar: 'جزر الديمانيات', lat: 23.8550, lon: 58.0900, kind: 'island', rank: 2, note: 'A chain of small protected islands with coral reefs.' },
  { id: 'salalah', name: 'Salalah', ar: 'صلالة', lat: 17.0150, lon: 54.0920, kind: 'city', rank: 1, note: 'The capital of Dhofar. From June to September the monsoon turns its hills green.' },
  { id: 'taqah', name: 'Taqah', ar: 'طاقة', lat: 17.0370, lon: 54.4030, kind: 'town', rank: 3 },
  { id: 'mirbat', name: 'Mirbat', ar: 'مرباط', lat: 16.9920, lon: 54.6920, kind: 'town', rank: 2 },
  { id: 'samhan', name: 'Jebel Samhan', ar: 'جبل سمحان', lat: 17.1790, lon: 54.8820, kind: 'peak', rank: 2, note: 'A long escarpment that drops to the coastal plain, and a refuge of the Arabian leopard.' },
  { id: 'mughsail', name: 'Mughsail', ar: 'المغسيل', lat: 16.8780, lon: 53.7770, kind: 'coast', rank: 2, note: 'A long white beach that ends in cliffs and blowholes.' },
  { id: 'thumrait', name: 'Thumrait', ar: 'ثمريت', lat: 17.6660, lon: 54.0280, kind: 'town', rank: 3 },
  { id: 'haima', name: 'Haima', ar: 'هيماء', lat: 19.9570, lon: 56.2760, kind: 'town', rank: 3 },
  { id: 'rubalkhali', name: 'Rub’ al Khali', ar: 'الربع الخالي', lat: 19.3000, lon: 54.0000, kind: 'desert', rank: 1, note: 'The Empty Quarter: the largest unbroken sand desert on Earth.' },
  { id: 'hallaniyat', name: 'Hallaniyat Islands', ar: 'جزر الحلانيات', lat: 17.5100, lon: 56.0200, kind: 'island', rank: 2 },
  { id: 'adam', name: 'Adam', ar: 'أدم', lat: 22.3800, lon: 57.5300, kind: 'town', rank: 3 },
  // Landmarks, modelled on their real ground plans (see landmarks.js).
  { id: 'grandmosque', name: 'Sultan Qaboos Grand Mosque', ar: 'جامع السلطان قابوس الأكبر', lat: 23.5838, lon: 58.3890, kind: 'landmark', rank: 2, note: 'Opened in 2001: a gilded dome fifty metres high, a main minaret of ninety, and four more at the corners of the arcades.' },
  { id: 'airport', name: 'Muscat International Airport', ar: 'مطار مسقط الدولي', lat: 23.6011, lon: 58.2886, kind: 'landmark', rank: 2, note: 'The terminal opened in 2018, with three piers reaching out between the two runways.' },
  { id: 'ameen', name: 'Mohammed Al Ameen Mosque', ar: 'جامع محمد الأمين', lat: 23.5784, lon: 58.4140, kind: 'landmark', rank: 3, note: 'White marble on a hill above the expressway, floodlit after dark and seen from across the city.' },
  { id: 'opera', name: 'Royal Opera House Muscat', ar: 'دار الأوبرا السلطانية مسقط', lat: 23.6142, lon: 58.4680, kind: 'landmark', rank: 3, note: 'Opened in 2011, in pale stone with arcades in the Omani manner.' },
  { id:'corniche', name:'Muttrah Corniche', ar:'كورنيش مطرح', aliases:'Matrah Corniche Mutrah harbour', lat:23.62071, lon:58.5645, kind:'landmark', rank:3, bearing:108 },
  { id:'mutrahsouq', name:'Mutrah Souq', ar:'سوق مطرح', aliases:'Muttrah Souk', lat:23.6203496, lon:58.5645, kind:'landmark', rank:3, bearing:185 },
  { id:'muscatgate', name:'Muscat Gate Museum', ar:'متحف بوابة مسقط', lat:23.6176594, lon:58.5868865, kind:'landmark', rank:3, bearing:149 },
  { id:'fishmarket', name:'Muttrah Fish Market', ar:'سوق مطرح للأسماك', lat:23.6247707, lon:58.562303, kind:'landmark', rank:3, bearing:170 },
  { id:'baranda', name:'Bait Al Baranda Museum', ar:'متحف بيت البرندة', lat:23.6229153, lon:58.5606775, kind:'landmark', rank:3, bearing:180 },
  { id:'riyam', name:'Riyam Incense Burner', ar:'مبخرة ريام', lat:23.6238321, lon:58.5795651, kind:'landmark', rank:3, bearing:148 },
  { id: 'mutrahfort', name: 'Mutrah Fort', ar: 'قلعة مطرح', lat: 23.6205, lon: 58.5671, kind: 'landmark', rank: 3, note: 'A sixteenth-century fort on the rocks above the corniche.' },
  { id: 'alalam', name: 'Al Alam Palace', ar: 'قصر العلم', lat: 23.6151, lon: 58.5951, kind: 'landmark', rank: 3, note: 'The ceremonial palace, its gold and blue columns facing the old town, with the forts of Al Jalali and Al Mirani guarding the harbour on either side.' },
  { id:'rustaqfort', name:'Rustaq Fort', ar:'حصن الرستاق', lat:23.3918, lon:57.4263, kind:'landmark', rank:3, bearing:330 },
  { id:'sunaysilah', name:'Sunaysilah Fort · Sur', ar:'حصن السنيسلة', lat:22.5794, lon:59.5042, kind:'landmark', rank:3, bearing:165 },
  { id:'ayjahlight', name:'Al Ayjah Lighthouse · Sur', ar:'منارة العيجة', lat:22.5690205, lon:59.5396808, kind:'landmark', rank:3, bearing:138 },
  { id:'ayjahcastle', name:'Al Ayjah Castle · Sur', ar:'حصن العيجة', lat:22.5652, lon:59.5432, kind:'landmark', rank:3, bearing:155 },
  { id: 'nakhalfort', name: 'Nakhal Fort', ar: 'قلعة نخل', lat: 23.3946, lon: 57.8287, kind: 'landmark', rank: 3, note: 'A fort wrapped round a rock outcrop at the foot of the mountains.' },
  { id: 'nizwafort', name: 'Nizwa Fort', ar: 'قلعة نزوى', lat: 22.9332, lon: 57.5300, kind: 'landmark', rank: 3, note: 'Built in the 1650s round a great drum of a tower.' },
  { id: 'bahlafort', name: 'Bahla Fort', ar: 'قلعة بهلاء', lat: 22.9645, lon: 57.3008, kind: 'landmark', rank: 3, note: 'Mud-brick walls and towers on a stone base, on the World Heritage list since 1987.' },
  { id: 'jabrin', name: 'Jabrin Castle', ar: 'حصن جبرين', lat: 22.9152, lon: 57.2490, kind: 'landmark', rank: 2, note: 'A seventeenth-century palace standing alone among the date palms.' },
  { id: 'soharmosque', name: 'Sultan Qaboos Grand Mosque, Sohar', ar: 'جامع السلطان قابوس بصحار', lat: 24.3127, lon: 56.7569, kind: 'landmark', rank: 3, note: 'A newer grand mosque, with a tiled dome in turquoise and four minarets.' },
  { id: 'salalahmosque', name: 'Sultan Qaboos Mosque, Salalah', ar: 'جامع السلطان قابوس بصلالة', lat: 17.0172, lon: 54.0939, kind: 'landmark', rank: 3, note: 'The great mosque in the middle of Salalah.' },
];

// Guided flights. Each leg: [lat, lon, height above ground in metres, place id to caption (optional)].
export const FLIGHTS = [
  {
    id: 'fjords', name: 'The fjords of Musandam',
    blurb: 'Over Khasab and down the length of Khor ash Sham, with the Strait of Hormuz beyond.',
    speed: 190, time: 'morning',
    legs: [[26.095, 56.212, 1300], [26.150, 56.245, 800, 'khasab'], [26.215, 56.270, 500], [26.218, 56.345, 320, 'khorsham'], [26.190, 56.420, 320], [26.215, 56.480, 500], [26.300, 56.470, 800, 'kumzar'], [26.400, 56.520, 1400, 'hormuz']],
  },
  {
    id: 'canyon', name: 'Jebel Shams and the canyon',
    blurb: 'From Al Hamra up the wall of Wadi Ghul to the roof of Oman.',
    speed: 185, time: 'evening',
    legs: [[23.030, 57.330, 1200], [23.110, 57.280, 700, 'alhamra'], [23.160, 57.215, 600], [23.205, 57.190, 500, 'ghul'], [23.250, 57.205, 700], [23.240, 57.262, 450, 'shams'], [23.200, 57.340, 800], [23.170, 57.420, 1000]],
  },
  {
    id: 'capital', name: 'Muscat and its coves',
    blurb: 'Along the corniche at Muttrah, past old Muscat, to the inlets of Bandar Khayran.',
    speed: 160, time: 'evening',
    legs: [[23.660, 58.440, 900], [23.632, 58.545, 420, 'muttrah'], [23.622, 58.600, 380, 'muscat'], [23.565, 58.655, 450, 'qantab'], [23.525, 58.735, 380, 'khayran'], [23.440, 58.800, 700, 'sifah']],
  },
  {
    id: 'landmarks', name: 'Landmarks of the capital',
    blurb: 'Low past the airport, the Grand Mosque and the Opera House to Mutrah Fort and Al Alam Palace.',
    speed: 120, time: 'morning',
    legs: [[23.612, 58.225, 500], [23.596, 58.283, 300, 'airport'], [23.590, 58.345, 300], [23.5815, 58.386, 230, 'grandmosque'], [23.581, 58.412, 260, 'ameen'], [23.609, 58.464, 240, 'opera'], [23.630, 58.520, 320], [23.6245, 58.566, 230, 'mutrahfort'], [23.6195, 58.594, 220, 'alalam'], [23.598, 58.640, 500]],
  },
  {
    id: 'sands', name: 'The red sands',
    blurb: 'Low over the long dune ridges of the Sharqiyah Sands.',
    speed: 200, time: 'evening',
    legs: [[22.480, 58.770, 900], [22.300, 58.790, 350, 'sands'], [22.100, 58.800, 260], [21.920, 58.820, 450]],
  },
  {
    id: 'south', name: 'Salalah and the escarpment',
    blurb: 'From the white beach at Mughsail to Salalah, then up the wall of the Dhofar mountains behind it.',
    speed: 200, time: 'morning',
    legs: [[16.870, 53.740, 700], [16.880, 53.790, 380, 'mughsail'], [16.960, 53.950, 500], [17.000, 54.060, 450, 'salalah'], [17.100, 54.160, 700], [17.200, 54.200, 1000]],
  },
];

// Where "fly anywhere" drops you: [place id, bearing to face, height above ground]
export const STARTS = {
  muscat: [300, 700], khasab: [45, 900], khorsham: [80, 600], shams: [330, 900], ghul: [30, 700], akhdar: [300, 900],
  sands: [180, 500], salalah: [60, 800], masirah: [200, 900], sur: [120, 700], nizwa: [330, 900], rubalkhali: [250, 700],
  grandmosque: [60, 260], airport: [300, 420], ameen: [200, 280], opera: [330, 260], mutrahfort: [200, 260], alalam: [10, 240],
  nakhalfort: [200, 280], nizwafort: [60, 240], bahlafort: [330, 260], jabrin: [330, 240], soharmosque: [250, 260], salalahmosque: [20, 260],
};

// Built-up ground that lights up after dark: [lat, lon, radius km, strength]. Towns in PLACES are
// added to this in code; these fill in the long sprawl of the capital and the Batinah coast.
export const LIGHTS = [
  [23.600, 58.440, 5.5, 0.9], [23.585, 58.385, 5, 0.9], [23.590, 58.545, 3, 0.85], [23.615, 58.300, 5.5, 0.85], [23.640, 58.110, 5, 0.75],
  [23.530, 58.500, 4, 0.6], [23.680, 57.890, 4.5, 0.6], [23.760, 57.620, 4, 0.5], [23.850, 57.440, 4, 0.5], [24.060, 57.100, 4, 0.5],
  [24.200, 56.890, 4, 0.5], [24.470, 56.620, 4.5, 0.55], [22.570, 59.480, 3, 0.5], [17.020, 54.150, 4.5, 0.7], [17.050, 54.020, 4, 0.6],
];
