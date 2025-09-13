import Svg, {
  ClipPath,
  Defs,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from "react-native-svg";

const ProfileFrame2Icon = ({ width, height, ...props }) => {
  const defaultWidth = 376;
  const defaultHeight = 156;
  const aspectRatio = defaultHeight / defaultWidth;

  const finalWidth = width ?? defaultWidth;
  const finalHeight = height ?? finalWidth * aspectRatio;

  return (
    <Svg
      width={finalWidth}
      height={finalHeight}
      viewBox="0 0 376 156"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      {...props}
    >
      <G clipPath="url(#b)">
        <Rect width={320} height={100} x={28} y={12} fill="#fff" rx={8} />
        <Path
          fill="url(#c)"
          d="M329.974 37.113c-22.002-55.693 31.638-51.098 15.552 6.455 16.086-57.553 60.453-37.822 15.438 1.215 45.015-39.037 58.452 9.208-.751 15.818 59.203-6.61 54.12 48.454 3.393 16.858 50.727 31.596 6.01 59.999-15.992 4.306 22.002 55.693-30.054 65.521-14.617 7.787-15.437 57.734-56.781 21.01-9.045-14.626-47.736 35.636-70.899-8.766-11.359-11.034-59.54 2.268-40.638-42.458 10.44-11.438-51.078-31.02-15.061-71.034 6.941-15.341Z"
          opacity={0.4}
        />
      </G>
      <Defs>
        <LinearGradient
          id="c"
          x1={316.919}
          x2={362.846}
          y1={4.066}
          y2={120.323}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset={0.245} stopColor="#6388FF" />
          <Stop offset={0.75} stopColor="#5F47FF" />
        </LinearGradient>
        <ClipPath id="b">
          <Rect width={320} height={100} x={28} y={12} fill="#fff" rx={8} />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

export default ProfileFrame2Icon;
