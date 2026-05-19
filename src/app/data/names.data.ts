export const FIRST_NAMES: string[] = [
  'Aerin', 'Aldric', 'Aldor', 'Bram', 'Brenna', 'Bryn', 'Cade', 'Calix',
  'Calla', 'Darya', 'Dorian', 'Elara', 'Emric', 'Fara', 'Faye', 'Finn',
  'Garrett', 'Gideon', 'Gwen', 'Hana', 'Hilde', 'Isolde', 'Ivan', 'Ivar',
  'Jade', 'Jasper', 'Joryn', 'Kael', 'Kessa', 'Kira', 'Leofric', 'Luna',
  'Lyra', 'Maerik', 'Mira', 'Morwenna', 'Nessa', 'Nolan', 'Nox', 'Orla',
  'Osric', 'Oswin', 'Petra', 'Phelan', 'Quinn', 'Rasha', 'Riven', 'Ros',
  'Sera', 'Silas', 'Soren', 'Tara', 'Theron', 'Thalion', 'Ulric', 'Ula',
  'Vance', 'Vera', 'Vex', 'Wren', 'Willa', 'Wulfric', 'Xander', 'Yael',
  'Ysolde', 'Zara', 'Zephyr',
];

export const LAST_NAMES: string[] = [
  'Ashvale', 'Blackthorn', 'Brightblade', 'Cinderholm', 'Cobaltmere',
  'Coldstone', 'Darkwater', 'Dawnshire', 'Deepveil', 'Duskwood',
  'Emberveil', 'Ferngully', 'Flintwood', 'Frostmere', 'Goldthorn',
  'Greymoor', 'Grimshaw', 'Hawkthorn', 'Hollowmere', 'Irongate',
  'Ironwood', 'Jadestone', 'Kestrel', 'Kettlebrook', 'Longbow',
  'Lorewood', 'Marshvale', 'Moonwhisper', 'Mosswood', 'Nethermore',
  'Nighthollow', 'Oakhaven', 'Oakenshield', 'Pineglow', 'Quicksilver',
  'Ravencroft', 'Ravenwood', 'Ridgefall', 'Riverstone', 'Shadowveil',
  'Silvermoon', 'Silverwood', 'Stonewall', 'Stormcrest', 'Swiftwood',
  'Thornwood', 'Truesilver', 'Umbrafall', 'Underwood', 'Vinethorn',
  'Veilsworth', 'Whitehorn', 'Wildmane', 'Yarrow',
];

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
