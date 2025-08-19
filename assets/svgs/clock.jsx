import * as React from "react";
import Svg, { Path } from "react-native-svg";

const ClockIcon = ({ size = 18, color = "#252525", ...props }) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="none"
    {...props}
  >
    <Path
      fill={color}
      d="M13.166 1.783A8.333 8.333 0 1 1 .671 9.27L.667 9l.004-.27a8.333 8.333 0 0 1 12.495-6.947ZM9 4a.833.833 0 0 0-.828.736l-.006.097V9l.008.11a.833.833 0 0 0 .164.397l.073.083 2.5 2.5.078.068a.833.833 0 0 0 1.022 0l.078-.069.07-.078a.833.833 0 0 0 0-1.022l-.07-.078-2.256-2.257v-3.82l-.006-.098A.833.833 0 0 0 9 4Z"
    />
  </Svg>
);

export default ClockIcon;
