import { Stack } from "expo-router";

export default function _layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Profile" }} />
      <Stack.Screen name="updateslotinprofile" />
      <Stack.Screen
        name="usermasterdata"
        options={{ title: "User Master Data" }}
      />
    </Stack>
  );
}
