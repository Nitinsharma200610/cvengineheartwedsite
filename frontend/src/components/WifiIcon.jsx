/* Wi-Fi icon whose drawing is vertically centred in its box,
   so it sits on the same line as the battery / signal / time in a status bar.
   (lucide's <Wifi/> has the dot at the very bottom, which makes it look "niche" / low.) */
export default function WifiIcon({ size = 12, strokeWidth = 2.4, style, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      style={{ display: 'block', flex: 'none', ...style }} aria-hidden="true" {...rest}>
      <path d="M2.5 8.6a14 14 0 0 1 19 0" />
      <path d="M6 12.4a9 9 0 0 1 12 0" />
      <path d="M9.4 16a4.2 4.2 0 0 1 5.2 0" />
      <path d="M12 19.4h.01" />
    </svg>
  );
}
