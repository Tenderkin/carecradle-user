import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"
const VideoIcon = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Rect width={24} height={24} fill="#5F47FF" rx={12} />
    <Path
      fill="#fff"
      fillRule="evenodd"
      d="M8.5 8a1.714 1.714 0 0 0-1.714 1.714v4.572A1.714 1.714 0 0 0 8.5 16h5.714a1.714 1.714 0 0 0 1.714-1.714v-.907l1.31 1.31a.57.57 0 0 0 .976-.403V9.714a.571.571 0 0 0-.975-.404l-1.31 1.31v-.906A1.714 1.714 0 0 0 14.213 8H8.5Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default VideoIcon
