import Svg, { Path, Rect } from "react-native-svg";
const TransparentArrow = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={34}
    height={34}
    fill="none"
    {...props}
  >
    <Rect
      width={23.5}
      height={23.5}
      x={17}
      y={0.383}
      stroke="#ECEEFF"
      strokeWidth={0.5}
      rx={11.75}
      transform="rotate(45 17 .383)"
    />
    <Path
      fill="#fff"
      fillRule="evenodd"
      d="M11.653 17a.75.75 0 0 1 .75-.75h7.383l-2.61-2.61a.75.75 0 0 1 1.061-1.06l3.89 3.89a.75.75 0 0 1 0 1.06l-3.89 3.89a.75.75 0 0 1-1.06-1.061l2.609-2.61h-7.383a.75.75 0 0 1-.75-.75Z"
      clipRule="evenodd"
    />
  </Svg>
);
export default TransparentArrow;
