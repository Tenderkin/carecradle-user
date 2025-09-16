import Svg, { Path, Rect } from "react-native-svg";

const ArrowIcon = ({
  width = 34,
  height = 34,
  color = "#5F47FF",
  arrowColor = "#fff",
  ...props
}) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 34 34"
    fill="none"
    {...props}
  >
    <Rect
      width={24}
      height={24}
      x={17}
      y={0.029}
      fill={color} // background circle color
      rx={12}
      transform="rotate(45 17 .03)"
    />
    <Path
      fill={arrowColor} // arrow color
      fillRule="evenodd"
      d="M11.653 17a.75.75 0 0 1 .75-.75h7.383l-2.61-2.61a.75.75 0 0 1 1.061-1.06l3.89 3.89a.75.75 0 0 1 0 1.06l-3.89 3.89a.75.75 0 0 1-1.06-1.061l2.609-2.61h-7.383a.75.75 0 0 1-.75-.75Z"
      clipRule="evenodd"
    />
  </Svg>
);

export default ArrowIcon;
