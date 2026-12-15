export type CommunityType = 'public' | 'private' | 'tech' | 'social';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: Date;
}
