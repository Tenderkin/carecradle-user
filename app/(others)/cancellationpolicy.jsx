import { View } from "react-native";
import { WebView } from "react-native-webview";
import CustomHeader from "../../components/customHeader";
import { useAuth } from "../../context/authContext";

export default function PrivacyPolicy() {
  const { settingsData } = useAuth();

  return (
    <View className="flex-1 bg-background">
      <CustomHeader title={"Cancellation Policy"} />
      <WebView
        originWhitelist={["*"]}
        source={{
          html: `
  <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          font-size: 16px;
          color: #333;
          line-height: 1.6;
          padding: 10px;
        }
      </style>
    </head>
    <body>${settingsData?.cancellationPolicy || "<p>No data</p>"}</body>
  </html>
`,
        }}
        style={{ flex: 1, margin: 12 }}
      />
    </View>
  );
}
