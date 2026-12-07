// Léo's videos from https://www.youtube.com/@mckennaleo, newest first.
// The first two are featured on the home page.
export const youtubeChannel = "https://www.youtube.com/@mckennaleo";

export const recordings = [
  { id: "o9-PS3s7NCA", piece: "Sorge infausta", composer: "Handel", work: "Orlando" },
  { id: "dvKnH1SKGhM", piece: "O Isis und Osiris", composer: "Mozart", work: "Die Zauberflöte" },
  { id: "EbTw1PU7M4A", piece: "Quand la flamme de l'amour", composer: "Bizet", work: "La jolie fille de Perth" },
  { id: "7SmgAwtTu_o", piece: "Che mai vegg'io", composer: "Verdi", work: "Ernani" },
  { id: "t5BO5M3-8Go", piece: "Wie Melodien zieht es", composer: "Brahms", work: "Op. 105" },
  { id: "0RZO9DmsDss", piece: "Addio!", composer: "Tosti", work: "" },
] as const;

export type Recording = (typeof recordings)[number];
