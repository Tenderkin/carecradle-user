import { Feather } from "@expo/vector-icons";
import { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { ActiveSubscriptionCard } from "../components/home/activesubscription";
import { FreeTrailCard } from "../components/home/freetrailcard";

const { width } = Dimensions.get("window");

export default function SubscriptionList({ subscriptionstatus }) {
  const subscriptions =
    subscriptionstatus?.data?.subscriptions?.filter(
      (item) => item?.status !== "Expired"
    ) || [];

  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const renderItem = ({ item }) => {
    return (
      <View style={{ width: width * 0.9 }}>
        {!item?.isTrial ? (
          <ActiveSubscriptionCard data={item} />
        ) : (
          <FreeTrailCard data={item} />
        )}
      </View>
    );
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      flatListRef.current?.scrollToIndex({
        index: newIndex,
        animated: true,
      });
      setCurrentIndex(newIndex);
    }
  };

  const goToNext = () => {
    if (currentIndex < subscriptions.length - 1) {
      const newIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({
        index: newIndex,
        animated: true,
      });
      setCurrentIndex(newIndex);
    }
  };

  const onMomentumScrollEnd = (event) => {
    const newIndex = Math.round(
      event.nativeEvent.contentOffset.x / (width * 0.9)
    );
    setCurrentIndex(newIndex);
  };

  // Don't render anything if there are no subscriptions
  if (subscriptions.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Cards with navigation buttons */}
      <View style={styles.carouselContainer}>
        {/* Previous Button */}

        {/* FlatList */}
        <Animated.FlatList
          ref={flatListRef}
          data={subscriptions}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          snapToAlignment="center"
          decelerationRate="fast"
          contentContainerStyle={{
            paddingHorizontal: (width - width * 0.9) / 2,
          }}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
          scrollEventThrottle={16}
          onMomentumScrollEnd={onMomentumScrollEnd}
          getItemLayout={(data, index) => ({
            length: width * 0.9,
            offset: width * 0.9 * index,
            index,
          })}
        />
      </View>
      {subscriptions.length > 1 && (
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "end",
            marginHorizontal: 20,
            marginVertical: 10,
          }}
        >
          <TouchableOpacity
            style={[
              styles.navButton,
              { opacity: currentIndex === 0 ? 0.3 : 1 },
            ]}
            onPress={goToPrevious}
            disabled={currentIndex === 0}
          >
            <Feather name="arrow-left" size={24} color="#5F47FF" />
          </TouchableOpacity>
          {/* Next Button */}
          <TouchableOpacity
            style={[
              styles.navButton,
              {
                marginLeft: 10,
              },
              { opacity: currentIndex === subscriptions.length - 1 ? 0.3 : 1 },
            ]}
            onPress={goToNext}
            disabled={currentIndex === subscriptions.length - 1}
          >
            <Feather name="arrow-right" size={24} color="#5F47FF" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  carouselContainer: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  navButton: {
    // position: "absolute",
    // top: "50%",
    zIndex: 2,
    // backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#5F47FF",
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 5,
    transform: [{ translateY: -20 }], // Center vertically
  },

  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 12,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#6C63FF",
    marginHorizontal: 4,
  },
});
