import Svg, { Line } from "react-native-svg";
import { Dimensions } from "react-native";

export default function DashedLineIcon(props) {
  return (
    <Svg width="100%" height={2} {...props}>
      <Line
        x1="0"
        y1="0"
        x2="100%"
        y2="0"
        stroke="black"
        strokeWidth="0.9"
        strokeDasharray="4,2"
      />
    </Svg>
  );
}
