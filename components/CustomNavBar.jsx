import { useSubContext } from "@/context/subscriptioncontext";
import Feather from "@expo/vector-icons/Feather";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import HomeIcon from "../assets/svgs/home";
import ProfileIcon from "../assets/svgs/profile";
import SubscriptionIcon from "../assets/svgs/subIcon";
const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

const PRIMARY_COLOR = "#f8f8ff";

const SECONDARY_COLOR = "#5F47FF";

const CustomNavBar = ({ state, descriptors, navigation }) => {
  const { RemovePackageData } = useSubContext();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 10 }]}>
      {state.routes.map((route, index) => {
        if (["_sitemap", "+not-found"].includes(route.name)) return null;

        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (route.name !== "(subscription)") {
            RemovePackageData();
          }
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
            // router.dismissAll();
          }
          // }
        };

        return (
          <AnimatedTouchableOpacity
            layout={LinearTransition.springify().mass(0.5)}
            key={route.key}
            onPress={onPress}
            style={[
              styles.tabItem,
              { backgroundColor: isFocused ? SECONDARY_COLOR : "transparent" },
            ]}
          >
            {getIconByRouteName(
              route.name,
              isFocused ? PRIMARY_COLOR : "#888888",
              isFocused
            )}
            {isFocused && (
              <Animated.Text
                entering={FadeIn.duration(200)}
                exiting={FadeOut.duration(200)}
                style={styles.text}
              >
                {label === "Subscription" ? "Services" : label}
              </Animated.Text>
            )}
          </AnimatedTouchableOpacity>
        );
      })}
    </View>
  );

  function getIconByRouteName(routeName, color, isFocused) {
    switch (routeName) {
      case "(home)":
        return isFocused ? (
          <View className="bg-white p-2 rounded-full">
            <HomeIcon color={"#5F47FF"} />
          </View>
        ) : (
          <View className="bg-white p-2 rounded-full">
            <HomeIcon color={color} />
          </View>
        );
      case "(subscription)":
        return isFocused ? (
          <View className="bg-white p-2 rounded-full">
            <SubscriptionIcon color={"#5F47FF"} />
          </View>
        ) : (
          <View className="bg-white p-3 rounded-full">
            <SubscriptionIcon color={color} />
          </View>
        );
      case "(profile)":
        return isFocused ? (
          <View className="bg-white p-2 rounded-full">
            <ProfileIcon color={"#5F47FF"} />
          </View>
        ) : (
          <View className="bg-white p-3 rounded-full">
            <ProfileIcon color={color} />
          </View>
        );

      default:
        return <Feather name="home" size={18} color={color} />;
    }
  }
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: PRIMARY_COLOR,
    width: "100%",
    alignSelf: "center",
    bottom: 0,
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 3,
  },
  tabItem: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: 46,
    paddingHorizontal: 13,

    borderRadius: 30,
  },
  text: {
    color: PRIMARY_COLOR,
    marginLeft: 8,
    fontWeight: "500",
    fontFamily: "nunitoBold",
  },
});

export default CustomNavBar;
