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
          gestureEnabled: false,
        }}
      />
      <Stack.Screen name="slotupdated" />
      <Stack.Screen name="subscriptiondetails" />
      <Stack.Screen name="videoconsultation" />
      <Stack.Screen name="deleteaccount" />
      <Stack.Screen name="customersupport" />
      <Stack.Screen name="tandc" />
      <Stack.Screen name="privacy" />
      <Stack.Screen name="about" />
      <Stack.Screen name="nursereview" />
      <Stack.Screen name="notifications" />
      <Stack.Screen name="nursevisit" />
      <Stack.Screen name="cancellationpolicy" />
      <Stack.Screen name="allconsulations" />
      <Stack.Screen
        name="selectaddressinmap"
        options={{
          title: "Select Address",
          headerShown: true,
        }}
      />
    </Stack>
  );
}
