import { useEffect } from "react";
import { Button, Text, View } from "react-native";
import {
  CopilotProvider,
  CopilotStep,
  useCopilot,
  walkthroughable,
} from "react-native-copilot";

const CopilotText = walkthroughable(Text);

function HomeScreen() {
  const { start } = useCopilot();

  // 👇 Auto start when component mounts
  useEffect(() => {
    start();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <CopilotStep
        text="Step 1: This is a hello world example!"
        order={1}
        name="hello"
      >
        <CopilotText style={{ fontSize: 18, marginBottom: 20 }}>
          👋 Hello world!
        </CopilotText>
      </CopilotStep>

      <CopilotStep
        text="Step 2: Press this button to continue"
        order={2}
        name="button"
      >
        <Button title="Tap Me" onPress={start} />
      </CopilotStep>
    </View>
  );
}

export default function App() {
  return (
    <CopilotProvider
      overlay="svg" // ✅ Customize tooltip
      tooltipStyle={{
        // backgroundColor: "#5F47FF", // tooltip background
        borderRadius: 12,
        padding: 12,
        // backgroundColor: "red",
      }}
      labels={{
        finish: "Done 🎉", // finish button text
        next: "Next", // next button text
        previous: "← Back", // previous button text
        skip: "Skip", // skip button text
      }}
      stepNumberComponent={({ currentStepNumber, currentStep }) => (
        <Text style={{ color: "white", fontWeight: "bold" }}>
          {/* {currentStepNumber}/{currentStep?.order} */}
        </Text>
      )}
    >
      <HomeScreen />
    </CopilotProvider>
  );
}
