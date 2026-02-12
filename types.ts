export enum CharacterType {
  HARU = 'HARU',
  LUNA = 'LUNA',
  ALL = 'ALL'
}

export interface Memory {
  id: string;
  character: CharacterType | 'BOTH';
  imageUrl: string;
  date: string; // Fake date format like '2024.05.21'
  title: string;
  description: string; // The RP narrative text
  tags: string[];
}

export interface CharacterProfile {
  id: CharacterType;
  name: string;
  role: string;
  mbti: string;
  age: number;
  height: number;
  appearance: string;
  personality: string;
  imageColor: string;
  accentColor: string;
  avatarUrl?: string;
}