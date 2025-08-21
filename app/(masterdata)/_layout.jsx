import { Stack } from "expo-router";

export default function _layout() {
  return (
    <Stack>
      <Stack.Screen name="editbabydata" />
      <Stack.Screen name="selectdependent" />
    </Stack>
  );
}
