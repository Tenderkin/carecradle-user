import { Stack } from "expo-router";

export default function _layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Profile" }} />
      <Stack.Screen name="personalinfo" />
      <Stack.Screen
        name="kycverification"
        options={{ title: "KYC Verification" }}
      />
    </Stack>
  );
}
