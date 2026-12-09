export interface Profile {
  id: string;
  name: string;
  handle: string;
  bio: string;
  era: string;
  category: "biblico" | "filosofo" | "teologo" | "escritor" | "cientista" | "contemporaneo";
  avatar: string; // initials or emoji fallback
  accentColor: string; // tailwind color class
}
