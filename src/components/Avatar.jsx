const AVATAR_PALETTES = [
  { bg: '#f4d9c6', skin: '#e8a882', hair: '#2c1e18', shirt: '#1f2937' },
  { bg: '#dce7f3', skin: '#f1c29b', hair: '#6b3e26', shirt: '#3b4f73' },
  { bg: '#fde2cc', skin: '#d4956a', hair: '#1d1d1f', shirt: '#b45309' },
  { bg: '#e6ddf3', skin: '#e0ac8b', hair: '#4a2c2a', shirt: '#5b3a7d' },
  { bg: '#f7d9e3', skin: '#c6865c', hair: '#211a1d', shirt: '#832f4f' },
];

export function Avatar({ index = 0, square = false }) {
  const { bg, skin, hair, shirt } =
    AVATAR_PALETTES[index % AVATAR_PALETTES.length];

  return (
    <span
      className={`av${square ? ' sq-av' : ''}`}
      style={{ background: bg, overflow: 'hidden' }}
    >
      <svg viewBox="0 0 32 32" width="100%" height="100%">
        <circle cx="16" cy="12" r="5.5" fill={skin} />
        <path
          d="M10.5 11.5c0-3.5 2.4-6 5.5-6s5.5 2.5 5.5 6c-.6-2-2.4-3-5.5-3s-4.9 1-5.5 3z"
          fill={hair}
        />
        <path d="M6 30c0-5.2 4.5-8.5 10-8.5s10 3.3 10 8.5" fill={shirt} />
      </svg>
    </span>
  );
}

export function AvatarStack({ ids }) {
  return (
    <span className="stack">
      {ids.map((id) => (
        <Avatar key={id} index={id} />
      ))}
    </span>
  );
}
