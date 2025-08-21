import { Stack } from "expo-router";

export default function _layout() {
  return (
    <Stack>
      <Stack.Screen
        name="paymentsuccess"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="paymentfailed"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen name="slotupdated" />
    </Stack>
  );
}
