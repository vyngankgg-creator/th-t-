
export interface AltarStyle {
  id: string;
  name: string;
  description: string;
  promptSuffix: string;
  thumbnail: string;
}

export interface GeneratedImage {
  url: string;
  timestamp: number;
}
