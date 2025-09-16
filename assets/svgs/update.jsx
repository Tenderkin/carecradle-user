import Svg, { Path, Rect } from "react-native-svg";

const SlotSVG = ({ width = 152, height = 108, ...props }) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 152 108"
    fill="none"
    {...props}
  >
    <Rect width={152} height={108} fill="#ECEEFF" rx={8} />
    <Rect
      width={24}
      height={24}
      x={131}
      y={73.029}
      fill="#5F47FF"
      rx={12}
      transform="rotate(45 131 73.03)"
    />
    <Path
      fill="#fff"
      fillRule="evenodd"
      d="M125.653 90a.752.752 0 0 1 .75-.75h7.383l-2.61-2.61a.752.752 0 0 1 0-1.06.752.752 0 0 1 1.061 0l3.889 3.89a.749.749 0 0 1 0 1.06l-3.889 3.89a.75.75 0 1 1-1.061-1.061l2.61-2.61h-7.383a.75.75 0 0 1-.75-.75Z"
      clipRule="evenodd"
    />
  </Svg>
);

export default SlotSVG;
