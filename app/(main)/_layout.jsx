import { Stack } from "expo-router";

export default function _layout() {
  return (
    <Stack>
      <Stack.Screen name="personalinfo" />
      <Stack.Screen
        name="kycverification"
        options={{ title: "KYC Verification" }}
      />
      <Stack.Screen name="pausesubscription" />
      <Stack.Screen
        name="choosesubscription"
        options={{
          headerShown: true,
        }}
      />
    </Stack>
  );
}
