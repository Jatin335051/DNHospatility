// The brand's social pages. Change a link here and it changes everywhere on the site.
// These are the clean versions of the share links (the ?si=… and ?knvt=… parts only track who shared them).
export const YOUTUBE_URL = "https://www.youtube.com/@dnhospitalityindia";
export const INSTAGRAM_URL = "https://www.instagram.com/dnhospitalityindia/";
export const HANDLE = "@dnhospitalityindia";
// Podcast page (Spotify). Left empty until the link is known; while empty, nothing links to Spotify.
export const SPOTIFY_URL = "";
export const SUBSCRIBE_URL = `${YOUTUBE_URL}?sub_confirmation=1`;

// Opens in a new tab; rel keeps the new tab from reaching back into this one.
export const external = { target: "_blank", rel: "noopener noreferrer" };

export function YouTubeIcon({ className = "size-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="#fff" /><path d="M10 9l5 3-5 3z" fill="#c4000b" /></svg>
  );
}

export function InstagramIcon({ className = "size-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="#fff" stroke="none" /></svg>
  );
}

export const youtubeBg = "bg-[#c4000b]";
export const instagramBg = "bg-[linear-gradient(45deg,#fdb441,#f0415b_45%,#a339c8_80%,#6a3fe0)]";

export function SpotifyIcon({ className = "size-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#1db954" stroke="none" /><path d="M7 9.500c3.500-1 7-.7 10 1M7.500 12.500c2.800-.8 5.500-.5 8 .9M8 15.500c2.200-.6 4.200-.4 6.200.6" /></svg>
  );
}

export const spotifyBg = "bg-[#1db954]";
