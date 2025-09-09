import { useEffect, useState } from "react";
import { Dimensions, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { PackageCard } from "./packagecard";

export default function AllPackagesCarosual({
  hideCarosual,
  packages,
  setSelectedPackage,
  selectedPackage,
}) {
  const { width } = Dimensions.get("window");
  const isTablet = width >= 768; // Adjust based on your design breakpoints
  const [currentIndex, setCurrentIndex] = useState(0);
  // const [cardHeight, setCardHeight] = useState(0);
  const [cardHeight, setCardHeight] = useState(400); // Set initial height
  const [cardHeights, setCardHeights] = useState({}); // Store heights for each card
  const [hideShowMore, setHideShowMore] = useState(false);

  // Calculate max height when cardHeights change
  useEffect(() => {
    const heights = Object.values(cardHeights);
    if (heights.length > 0) {
      const maxHeight = Math.max(...heights);
      setCardHeight(maxHeight); // Add some padding
    }
  }, [cardHeights]);

  const handleCardLayout = (event, index) => {
    const { height } = event.nativeEvent.layout;
    setCardHeights((prev) => ({
      ...prev,
      [index]: height,
    }));
  };

  const renderPaginationDots = () => {
    return (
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
  };

  return (
    <View className="flex-1 items-center justify-center">
      <Carousel
        width={width}
        height={cardHeight}
        data={packages}
        scrollAnimationDuration={3000}
        mode="parallax"
        pagingEnabled={true}
        autoPlayInterval={3000}
        modeConfig={{
          parallaxScrollingOffset: 40,
          parallaxScrollingScale: 0.9,
        }}
        enableSnap={true}
        panGestureHandlerProps={{
          activeOffsetX: [-10, 10], // 👈 ignore tiny vertical drags
        }}
        onScrollStart={() => setHideShowMore(true)}
        onSnapToItem={(index) => setCurrentIndex(index)}
        onProgressChange={(offsetProgress, absoluteProgress) => {
          setCurrentIndex(Math.round(absoluteProgress));
        }}
        renderItem={({ item, index }) => (
          <View
            onLayout={(e) => handleCardLayout(e, index)}
            style={{ justifyContent: "center" }}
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
