import * as React from "react"
import Svg, { Path } from "react-native-svg"
const DangerIcon = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={15}
    fill="none"
    {...props}
  >
    <Path
      fill="#ED0000"
      d="m8.974 1.361 6.476 11.215a1.124 1.124 0 0 1-.975 1.688H1.525a1.125 1.125 0 0 1-.975-1.688L7.026 1.361a1.125 1.125 0 0 1 1.948 0ZM8 10.25a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM8 5a.75.75 0 0 0-.745.662l-.005.088v3a.75.75 0 0 0 1.495.088l.005-.088v-3A.75.75 0 0 0 8 5Z"
    />
  </Svg>
)
export default DangerIcon
