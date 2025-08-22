import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";

const CalenderIcon = ({
  width = 28,
  height = 28,
  color = "#5F47FF",
  bgColor = "#ECEEFF",
  ...props
}) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Rect width={24} height={24} fill={bgColor} rx={12} />
    <G fill={color} clipPath="url(#a)">
      <Path
        d="M16.167 11.166H7.833v3.75a1.25 1.25 0 0 0 1.25 1.25h5.834a1.25 1.25 0 0 0 1.25-1.25v-3.75Zm-6.25-.833a.417.417 0 0 1-.417-.417V8.25a.417.417 0 0 1 .833 0v1.666a.417.417 0 0 1-.416.417Zm4.166 0a.417.417 0 0 1-.416-.417V8.25a.417.417 0 0 1 .833 0v1.666a.417.417 0 0 1-.417.417Z"
        opacity={0.5}
      />
      <Path d="M14.917 8.667H14.5v1.25a.417.417 0 1 1-.833 0v-1.25h-3.334v1.25a.417.417 0 1 1-.833 0v-1.25h-.417a1.25 1.25 0 0 0-1.25 1.25v1.25h8.334v-1.25a1.25 1.25 0 0 0-1.25-1.25Z" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M7 7h10v10H7z" />
      </ClipPath>
    </Defs>
  </Svg>
);

export default CalenderIcon;
