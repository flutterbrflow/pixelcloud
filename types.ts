export interface MediaItem {
  id: string;
  url: string;
  thumbnailUrl: string;
  title: string;
  date: string; // ISO string or display string
  group: string; // "Today", "Yesterday", etc.
  type: 'image' | 'video';
  duration?: string;
  isFavorite?: boolean;
  metadata?: {
    width: number;
    height: number;
    size: string;
    camera?: string;
    lens?: string;
    iso?: string;
    aperture?: string;
    shutter?: string;
    location?: string;
  };
}

export interface Album {
  id: string;
  title: string;
  count: number;
  coverUrl: string;
  type: 'user' | 'smart';
  smartType?: 'people' | 'places' | 'favorites' | 'recent';
  previewImages?: string[]; // For smart collages
}

export interface UploadFile {
  id: string;
  name: string;
  size: string;
  previewUrl: string;
  status: 'uploading' | 'completed' | 'error' | 'pending';
  progress: number;
  errorMessage?: string;
}
