import { useEffect, useRef, useState } from "react";
import { Dimensions, FlatList, View } from "react-native";
import { PackageCard } from "./packagecard";

export default function AllPackagesFlatList({
  hideCarosual,
  packages,
  setSelectedPackage,
  selectedPackage,
  vertical = false, // 👈 add toggle (true = vertical scrolling)
}) {
  console.log("packages---", packages);
  const { width, height } = Dimensions.get("window");
  const isTablet = width >= 768;
  const flatListRef = useRef(null);

  const [cardHeight, setCardHeight] = useState(400);
  const [cardHeights, setCardHeights] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hideShowMore, setHideShowMore] = useState(false);

  // Adjust card height to fit tallest card
  useEffect(() => {
    const heights = Object.values(cardHeights);
    if (heights.length > 0) {
      const maxHeight = Math.max(...heights);
      setCardHeight(maxHeight);
    }
  }, [cardHeights]);

  const handleCardLayout = (event, index) => {
    const { height } = event.nativeEvent.layout;
    setCardHeights((prev) => ({
      ...prev,
      [index]: height,
    }));
  };

  const handleScroll = (event) => {
    const offset = vertical
      ? event.nativeEvent.contentOffset.y
      : event.nativeEvent.contentOffset.x;

    const size = vertical ? cardHeight : width;
    const index = Math.round(offset / size);
    setCurrentIndex(index);
  };

  const renderPaginationDots = () => (
    <View className="flex-row justify-center items-center mt-3 space-x-1 gap-x-1">
      {packages &&
        packages.map((_, index) => (
          <View
            key={index}
            className={`h-2 rounded-full ${
              index === currentIndex ? "bg-gray-500 w-4" : "bg-gray-300 w-2"
            }`}
          />
        ))}
    </View>
  );

  return (
    <View className="flex-1 items-center justify-center">
      <FlatList
        ref={flatListRef}
        data={packages}
        keyExtractor={(_, i) => i.toString()}
        horizontal={!vertical}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        snapToAlignment="center"
        decelerationRate="fast"
        onScrollBeginDrag={() => setHideShowMore(true)}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item, index }) => (
          <View
            onLayout={(e) => handleCardLayout(e, index)}
            style={{
              justifyContent: "center",
              width: vertical ? width : width,
              // height: vertical ? cardHeight : cardHeight,
            }}
          >
            <PackageCard
              data={item}
              hideShowMore={hideShowMore}
              setHideShowMore={setHideShowMore}
              setSelectedPackage={setSelectedPackage}
              selectedPackage={selectedPackage}
            />
          </View>
        )}
      />

      {/* Pagination Dots */}
      {renderPaginationDots()}
    </View>
  );
}
