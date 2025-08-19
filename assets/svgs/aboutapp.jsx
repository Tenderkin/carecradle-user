import Svg, { Path } from "react-native-svg";

const AboutApp = ({ width = 22, height = 22, color = "#252525", ...props }) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 18 18"
    fill="none"
    {...props}
  >
    <Path
      fill={color}
      d="M9.375 4.875a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM1.5 1.5h6.75v6.75H1.5V1.5Zm0 8.25h6.75v6.75H1.5V9.75Zm8.25 0h6.75v6.75H9.75V9.75Z"
    />
  </Svg>
);

export default AboutApp;
