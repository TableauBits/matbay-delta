const MAX_SONGS_IN_SHOWCASE = 10;
const MAX_ARTISTS_IN_SHOWCASE = 10;

// Types
interface User {
  id: string,
  authID: string,
  handle: string,
  displayName: string,
  imageURL: string,
  bannerURL: string | null,
  joinDate: string,
  description: string,
}

interface UserArtistShowcase {
  user: string,
  artist: number,
  addDate: string,
}

interface UserSongShowcase {
  user: string,
  song: number,
  addDate: string,
}

interface UserIdResponse {
    id: string
}

interface UserShowcase {
    songShowcase: UserSongShowcase[],
    artistShowcase: UserArtistShowcase[],
}

// Request bodies
interface UserUpdateRequestBody {
  displayName: string,
  imageURL: string,
  description: string,
  bannerURL: string | null,
}

interface UserAddArtistShowcaseRequestBody {
  artists: number[],
}

interface UserAddSongShowcaseRequestBody {
  songs: number[],
}

export type {
  MAX_SONGS_IN_SHOWCASE,
  MAX_ARTISTS_IN_SHOWCASE,
  User, 
  UserAddArtistShowcaseRequestBody,
  UserAddSongShowcaseRequestBody,
  UserArtistShowcase,
  UserShowcase,
  UserIdResponse,
  UserSongShowcase,
  UserUpdateRequestBody,
};
