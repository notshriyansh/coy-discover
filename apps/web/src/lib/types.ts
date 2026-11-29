export type Profile = {
  id: string;
  name: string;
  age: number;
  photoUrl: string;
  bio: string;
  city: string | null;
  college: string | null;
  interests: string[];
};

export type FeedResponse = {
  profiles: Profile[];
  count: number;
};

export type SwipeDirection = "LIKE" | "PASS";

export type SwipeResponse = {
  swipe: {
    targetUserId: string;
    direction: SwipeDirection;
  };
  match: {
    id: string;
    createdAt: string;
    profile: Profile;
  } | null;
};

export type Match = {
  id: string;
  matchedAt: string;
  profile: Profile;
};

export type MatchesResponse = {
  matches: Match[];
  count: number;
};
