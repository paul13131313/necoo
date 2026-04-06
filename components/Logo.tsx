export default function Logo() {
  // "nec" text ends around x=34, ∞ symbol spans from x=35 to x=55
  // Total content width ≈ 56px, centered in viewBox
  return (
    <svg
      width="56"
      height="26"
      viewBox="0 0 56 26"
      className="block"
    >
      <text
        x="0"
        y="20"
        fill="white"
        fontFamily="'Trebuchet MS', 'Avenir', 'Helvetica Neue', sans-serif"
        fontWeight="700"
        fontSize="21"
        letterSpacing="0"
      >
        nec
      </text>
      <path
        d="
          M 45,14.5
          C 45,11.8  47.2,9.8  50,9.8
          C 52.8,9.8  55,11.8  55,14.5
          C 55,17.2  52.8,19.2  50,19.2
          C 47.2,19.2  45,17.2  45,14.5
          Z
          M 45,14.5
          C 45,17.2  42.8,19.2  40,19.2
          C 37.2,19.2  35,17.2  35,14.5
          C 35,11.8  37.2,9.8  40,9.8
          C 42.8,9.8  45,11.8  45,14.5
          Z
        "
        fill="none"
        stroke="white"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
