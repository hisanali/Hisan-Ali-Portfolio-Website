import { ARCH, GARDEN, LIFT, WRECK, canyonX, random } from './world.js?v=1';
const at = (x, y, z) => ({ x, y, z });
export const PLACES = { arch: at(ARCH.x, -8.5, ARCH.z), canyon: at(canyonX(-205), -26, -205), bend: at(canyonX(-262), -36, -262), wreck: at(WRECK.x, -42, WRECK.z + 26), trench: at(-2, -70, -418), garden: at(GARDEN.x, GARDEN.y + 10, GARDEN.z + 2), lift: at(LIFT.x, LIFT.y, LIFT.z) };

// Everything that can go in the species journal, in the order a diver is likely to meet it.
export const SPECIES = [
  { id: 'fusilier', name: 'Blue and yellow fusilier', latin: 'Caesio teres', where: 'Open water over the reef', note: 'Feeds on plankton in fast daytime schools, then sleeps in cracks in the reef.', range: 13 },
  { id: 'sergeant', name: 'Indo-Pacific sergeant', latin: 'Abudefduf vaigiensis', where: 'Coral heads', note: 'Males turn bluer while they guard a patch of eggs.', range: 9 },
  { id: 'butterfly', name: 'Raccoon butterflyfish', latin: 'Chaetodon lunula', where: 'Coral heads', note: 'Often travels in pairs, and feeds mostly at night.', range: 9 },
  { id: 'angel', name: 'Yellowbar angelfish', latin: 'Pomacanthus maculosus', where: 'Reef slopes', note: 'Common around Arabia. The yellow bar appears as the young fish grows up.', range: 10 },
  { id: 'anemone', name: 'Oman anemonefish', latin: 'Amphiprion omanensis', where: 'Anemones', note: 'Found only off Oman and Yemen. The largest fish in each anemone is the female.', range: 7 },
  { id: 'turtle', name: 'Green turtle', latin: 'Chelonia mydas', where: 'Sunlit reef', note: 'Can rest underwater for hours. Females return to the coast where they hatched.', range: 15 },
  { id: 'eagle', name: 'Spotted eagle ray', latin: 'Aetobatus ocellatus', where: 'Canyon mouth', note: 'Digs shellfish out of the sand with its flat snout and crushes them with plate-like teeth.', range: 17 },
  { id: 'barracuda', name: 'Barracuda', latin: 'Sphyraena', where: 'Blue canyon', note: 'Schools circle by day and break up to hunt after dark.', range: 16 },
  { id: 'jelly', name: 'Moon jelly', latin: 'Aurelia', where: 'Drifting near the wreck', note: 'Has no brain or heart. The four pale rings are its reproductive organs.', range: 8 },
  { id: 'grouper', name: 'Brown-spotted grouper', latin: 'Epinephelus chlorostigma', where: 'Under the wreck', note: 'Starts life female. Some become male as they grow.', range: 11 },
  { id: 'flashlight', name: 'Flashlight fish', latin: 'Anomalops katoptron', where: 'The dark below 80 m', note: 'Bacteria under each eye make the light. The fish blinks it on and off.', range: 14 },
  { id: 'oarfish', name: 'Giant oarfish', latin: 'Regalecus glesne', where: 'The trench', note: 'The longest bony fish known, up to about 8 m. It hangs upright in the dark and is rarely filmed alive.', range: 17, rare: true },
  { id: 'whaleshark', name: 'Whale shark', latin: 'Rhincodon typus', where: 'Above the wreck at night', note: 'The largest fish alive. Its spot pattern identifies each animal like a fingerprint.', range: 24, rare: true },
  { id: 'manta', name: 'Reef manta ray', latin: 'Mobula alfredi', where: 'Off the lift line in strong water', note: 'Leans into the current to feed. The marks on its belly never change.', range: 20, rare: true },
  { id: 'siphon', name: 'Giant siphonophore', latin: 'Praya dubia', where: 'The trench', note: 'Looks like one animal but is a colony of thousands, each doing one job.', range: 20, rare: true }
];
export const speciesOf = id => SPECIES.find(s => s.id === id);

// place: where the lost thing can lie. The seabed height is filled in by the game.
const SITES = { wreck: 'wreck', giants: [[canyonX(-181) - 4, -181], [canyonX(-196) + 5, -196], [canyonX(-168) + 3, -168]], garden: [[GARDEN.x + 8, GARDEN.z + 6], [GARDEN.x - 12, GARDEN.z - 4], [GARDEN.x + 3, GARDEN.z - 13]] };
export const MISSIONS = [
  { id: 'survey', name: 'The Lost Survey', place: 'Reef, canyon and wreck', find: 'drone', sites: SITES.wreck, via: ['arch', 'canyon', 'bend'], area: 'wreck', rare: 'oarfish', rareAt: 'garden', deepVia: ['trench'], day: 1, warm: 0, current: 0.45,
    intro: 'Something beyond the reef is calling for help.', search: 'The call stops at the wreck. Point the nose and use sonar to find the survey drone.', found: 'Drone aboard. Its last frame shows a ribbon of light, down in the trench.', deep: 'Follow the ribbon of light', deepNote: 'Into the trench, 95 m', win: 'The survey drone is home.', winRare: 'You brought back the drone and the first film of the ribbon of light: a giant oarfish.' },
  { id: 'night', name: 'Night Shift', place: 'Canyon after dark', find: 'hydrophone', sites: SITES.giants, via: ['arch'], area: 'canyon', rare: 'whaleshark', rareAt: 'wreck', deepVia: ['bend'], day: 0.04, warm: 0, current: 0.5,
    intro: 'A hydrophone went quiet last night. Its last sound was something huge.', search: 'It broke loose under the leaning corals. Sweep the canyon floor with sonar.', found: 'Hydrophone aboard. The huge sound is still on the tape, and it came from the wreck.', deep: 'Find what made the sound', deepNote: 'On to the wreck, 30 m', win: 'The hydrophone is home.', winRare: 'The tape and your film match. The sound was a whale shark passing over the wreck.' },
  { id: 'tide', name: 'Strong Water', place: 'Wreck at dusk', find: 'bell', sites: SITES.wreck, via: ['arch', 'canyon', 'bend'], area: 'wreck', rare: 'manta', rareAt: 'ledge', deepVia: [], day: 0.62, warm: 1, current: 1.5,
    intro: 'Dusk, with the current running. The bell of the Marjan is somewhere under the wreck.', search: 'Bronze rings back clearly. Sweep around the hull with sonar.', found: 'The bell reads Marjan, 1961. Wide shadows are gliding past the lift line.', deep: 'Film the shadows', deepNote: 'Off the ledge, 20 m, strong current', win: 'The Marjan’s bell is home.', winRare: 'The bell is home, and the shadows have a name: reef mantas, feeding in the current.' },
  { id: 'choir', name: 'The Choir', place: 'Bottom of the trench', find: 'logger', sites: SITES.garden, via: ['arch', 'canyon', 'bend', 'wreck', 'trench'], area: 'garden', rare: 'siphon', rareAt: 'garden', deepVia: [], day: 0.8, warm: 0.15, current: 0.35, battery: 1.35,
    intro: 'A logger in the trench has recorded the same slow pulse every night for a year.', search: 'You are at the bottom of the trench. Find the logger with sonar.', found: 'Logger aboard. The pulse is still going, and it is close.', deep: 'Find the pulse', deepNote: 'Same depth, just beyond the light', win: 'The logger is home.', winRare: 'The pulse was light, not sound: a giant siphonophore, longer than the wreck’s mast.' }
];
export function randomDive(seed) {
  const r = random(seed), pick = a => a[Math.floor(r() * a.length)], base = pick(MISSIONS), guest = pick(MISSIONS.filter(m => m.rareAt !== 'garden' || base.area !== 'canyon')), when = pick([{ day: 1, warm: 0 }, { day: 0.05, warm: 0 }, { day: 0.62, warm: 1 }, { day: 0.85, warm: 0.2 }]);
  return { ...base, ...when, id: 'open', seed, name: 'Open Water', place: 'A different dive every time', rare: guest.rare, rareAt: guest.rareAt, deepVia: guest.rareAt === 'garden' && base.area !== 'garden' ? ['trench'] : [], find: pick(['drone', 'hydrophone', 'bell', 'logger']), current: 0.4 + r() * 1.1, battery: base.battery || 1.1,
    intro: 'New call, new water. Follow the signal.', search: 'The signal ends here. Sweep with sonar.', found: 'Aboard. Sonar shows something large nearby.', deep: 'Go and see', deepNote: 'Rare wildlife on sonar', win: 'Another one home.', winRare: 'Another one home, with rare film.' };
}
PLACES.ledge = at(LIFT.x + 30, -19, LIFT.z - 14);
