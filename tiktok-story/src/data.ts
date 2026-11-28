// Originalstory im Format "Blocky-Welt + Erzähler + Karaoke-Untertitel".
// Text hier ändern -> Video passt Länge automatisch an.
export type Emotion = 'happy' | 'sad' | 'shock' | 'angry';
export type Actor = {
  who: 'dad' | 'eli' | 'boss' | 'grandma';
  x: number; // 0..100 (% der Breite)
  scale?: number;
  emotion?: Emotion;
  flip?: boolean;
  anim?: 'bob' | 'run' | 'shake' | 'still';
};
export type Scene = {
  text: string;
  bg: [string, string];
  ground?: string;
  props?: {emoji: string; x: number; y: number; size: number; spin?: boolean}[];
  actors: Actor[];
  big?: string; // grosser Text-Gag im Bild (z.B. Brief)
  zoom?: number;
};

export const scenes: Scene[] = [
  {
    text: 'In this city, everyone gets exactly ONE superpower.',
    bg: ['#7ec8ff', '#d9f1ff'], ground: '#6bbf59',
    props: [{emoji: '🏙️', x: 50, y: 30, size: 380}, {emoji: '☁️', x: 15, y: 10, size: 150}],
    actors: [{who: 'eli', x: 35, emotion: 'happy'}, {who: 'dad', x: 68, emotion: 'happy'}],
  },
  {
    text: 'Mr. Hale got the strongest one. Super speed.',
    bg: ['#ffd36e', '#fff3c4'], ground: '#c98a3b',
    props: [{emoji: '⚡', x: 50, y: 22, size: 300, spin: true}],
    actors: [{who: 'dad', x: 50, scale: 1.3, emotion: 'happy', anim: 'run'}],
  },
  {
    text: 'But he never used it. Not once.',
    bg: ['#9fb4c7', '#dfe8f0'], ground: '#7b8794',
    props: [{emoji: '🚌', x: 70, y: 38, size: 360}],
    actors: [{who: 'dad', x: 28, emotion: 'sad', anim: 'bob'}],
  },
  {
    text: 'He took the slow bus to work every single day.',
    bg: ['#9fb4c7', '#dfe8f0'], ground: '#7b8794',
    props: [{emoji: '🚌', x: 55, y: 40, size: 420}, {emoji: '⏰', x: 18, y: 12, size: 150}],
    actors: [{who: 'dad', x: 22, emotion: 'sad', anim: 'bob'}],
  },
  {
    text: 'His son Eli was embarrassed. "Dad, you are so boring."',
    bg: ['#ffb3c1', '#ffe5ea'], ground: '#b07d62',
    actors: [{who: 'eli', x: 32, emotion: 'angry', anim: 'shake'}, {who: 'dad', x: 70, emotion: 'sad', flip: true}],
  },
  {
    text: 'Then a letter arrived.',
    bg: ['#2b2d42', '#4a4e69'], ground: '#22223b',
    props: [{emoji: '✉️', x: 50, y: 42, size: 420, spin: true}],
    actors: [],
    zoom: 1.15,
  },
  {
    text: 'Unused powers will be confiscated this Friday.',
    bg: ['#fff1f1', '#ffd6d6'], ground: '#d9d9d9',
    big: 'FINAL NOTICE\nUNUSED POWERS\nWILL BE\nCONFISCATED\nFRIDAY',
    actors: [],
  },
  {
    text: 'Dad read it. And threw it in the bin.',
    bg: ['#8d99ae', '#edf2f4'], ground: '#6c757d',
    props: [{emoji: '🗑️', x: 75, y: 55, size: 260}, {emoji: '📄', x: 55, y: 30, size: 120, spin: true}],
    actors: [{who: 'dad', x: 32, emotion: 'sad', anim: 'bob'}],
  },
  {
    text: 'But Eli saw everything.',
    bg: ['#3a0ca3', '#7209b7'], ground: '#240046',
    props: [{emoji: '👀', x: 50, y: 28, size: 300}],
    actors: [{who: 'eli', x: 50, scale: 1.3, emotion: 'shock', anim: 'shake'}],
    zoom: 1.2,
  },
  {
    text: 'Friday came. Eli followed his dad in secret.',
    bg: ['#1d3557', '#457b9d'], ground: '#14213d',
    props: [{emoji: '🌙', x: 80, y: 10, size: 170}],
    actors: [{who: 'dad', x: 70, emotion: 'sad', flip: true, anim: 'bob'}, {who: 'eli', x: 25, scale: 0.9, emotion: 'shock', anim: 'bob'}],
  },
  {
    text: 'Dad walked into an old hospital. Eli froze.',
    bg: ['#caf0f8', '#ffffff'], ground: '#ade8f4',
    props: [{emoji: '🏥', x: 50, y: 32, size: 440}],
    actors: [{who: 'eli', x: 50, emotion: 'shock', anim: 'shake'}],
  },
  {
    text: 'Inside, the nurse whispered: "Same as every week, Mr. Hale?"',
    bg: ['#e9f5db', '#ffffff'], ground: '#b5c99a',
    actors: [{who: 'grandma', x: 30, emotion: 'happy'}, {who: 'dad', x: 70, emotion: 'sad', flip: true}],
  },
  {
    text: 'Dad nodded, and in one second, he was gone.',
    bg: ['#ffd36e', '#fff3c4'], ground: '#c98a3b',
    props: [{emoji: '💨', x: 40, y: 45, size: 280}, {emoji: '⚡', x: 70, y: 25, size: 220, spin: true}],
    actors: [{who: 'dad', x: 80, emotion: 'happy', anim: 'run'}],
  },
  {
    text: 'He had been delivering medicine to sick kids all over the country. Every night. For ten years.',
    bg: ['#2b2d42', '#8d99ae'], ground: '#22223b',
    props: [{emoji: '💊', x: 25, y: 25, size: 170, spin: true}, {emoji: '🌍', x: 72, y: 28, size: 300}],
    actors: [{who: 'dad', x: 50, emotion: 'happy', anim: 'run'}],
  },
  {
    text: 'Eli cried. "I thought you were boring."',
    bg: ['#ffb3c1', '#ffe5ea'], ground: '#b07d62',
    actors: [{who: 'eli', x: 35, emotion: 'sad', anim: 'bob'}, {who: 'dad', x: 68, emotion: 'happy', flip: true}],
  },
  {
    text: 'Dad smiled. "The best power is the one nobody sees."',
    bg: ['#fff3b0', '#fff9e0'], ground: '#e0c36a',
    props: [{emoji: '✨', x: 50, y: 18, size: 220, spin: true}],
    actors: [{who: 'dad', x: 50, scale: 1.25, emotion: 'happy', anim: 'bob'}],
  },
  {
    text: 'But on Monday, the Council knocked. And they were not here to talk.',
    bg: ['#1b1b1e', '#4a4e69'], ground: '#0d0d0f',
    props: [{emoji: '🚪', x: 50, y: 34, size: 380}],
    actors: [{who: 'boss', x: 50, emotion: 'angry', scale: 1.2, anim: 'shake'}],
    zoom: 1.15,
  },
  {
    text: 'Follow for part two.',
    bg: ['#ff006e', '#8338ec'], ground: '#3a0ca3',
    big: 'PART 2\n👇',
    actors: [],
  },
];
