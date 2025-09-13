import Svg, {
  ClipPath,
  Defs,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from "react-native-svg";

const ProfileFrameIcon = ({ width = "100%", height = "100%", ...props }) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 208 157"
    preserveAspectRatio="xMidYMid slice" // fills container better
    fill="none"
    {...props}
  >
    <G>
      <G clipPath="url(#b)">
        <Rect width={152} height={100} x={28} y={12.409} fill="#fff" rx={8} />
        <Path
          fill="url(#c)"
          d="M171.592 36.828c-22.002-55.694 31.638-51.098 15.551 6.455 16.087-57.553 60.453-37.822 15.439 1.215 45.014-39.037 58.451 9.208-.751 15.818 59.202-6.61 54.12 48.454 3.393 16.858 50.727 31.596 6.009 59.999-15.993 4.306 22.002 55.693-30.054 65.521-14.617 7.787-15.437 57.734-56.78 21.01-9.044-14.626-47.736 35.636-70.9-8.767-11.36-11.034-59.54 2.267-40.637-42.458 10.441-11.438-51.078-31.02-15.061-71.035 6.941-15.341Z"
          opacity={0.4}
        />
      </G>
    </G>
    <Defs>
      <LinearGradient
        id="c"
        x1={158.536}
        x2={204.464}
        y1={3.781}
        y2={120.038}
        gradientUnits="userSpaceOnUse"
      >
        <Stop offset={0.245} stopColor="#6388FF" />
        <Stop offset={0.75} stopColor="#5F47FF" />
      </LinearGradient>
      <ClipPath id="b">
        <Rect width={152} height={100} x={28} y={12.409} fill="#fff" rx={8} />
      </ClipPath>
    </Defs>
  </Svg>
);

export default ProfileFrameIcon;
