/** The fastmon F-mark, in the text color of its surface. Same drawing as on
 *  fastmon.eu: three bars, the two folds at 55 % opacity. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="150 390 1080 1230"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      fill="currentColor"
    >
      <polygon points="173,692 715,692 936,846 401,846" opacity="0.55" />
      <polygon points="245,1126 545,1126 622,1274" opacity="0.55" />
      <polygon points="173,692 1044,692 1201,415 329,415" />
      <polygon points="400,846 940,846 785,1126 245,1126" />
      <polygon points="245,1126 622,1274 509,1596" />
    </svg>
  );
}
