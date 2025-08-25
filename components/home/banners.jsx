import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { Dimensions, Image, Pressable, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { AllBannersApi } from "../../services/calls";

export default function HomeCarousel() {
  // console.log("ccc", data);
  const { width } = Dimensions.get("window");
  const isTablet = width >= 768; // Adjust based on your design breakpoints
  const [currentIndex, setCurrentIndex] = useState(0);

  const { data: banners } = useQuery({
    queryKey: ["AllBanners"],
    queryFn: AllBannersApi,
  });
  console.log("all bannes data", banners);
  const renderPaginationDots = () => {
    return (
      <View className="flex-row justify-center mb-4 items-center mt-3 space-x-1 gap-x-1">
        {banners?.data.map((_, index) => (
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
  const handleSnap = useCallback((index) => {
    setCurrentIndex(index);
  }, []);
  return (
    <View id="carousel-component self-center ">
      {/* {!hideCarosual && data?.length > 1 ? ( */}
      <Carousel
        loop
        width={width}
        height={width * 0.55}
        autoPlay={true}
        data={banners?.data}
        scrollAnimationDuration={4000}
        autoPlayInterval={4000}
        mode="parallax"
        pagingEnabled={true}
        modeConfig={{
          parallaxScrollingOffset: 50,
          parallaxScrollingScale: 0.9,
        }}
        onSnapToItem={handleSnap}
        onProgressChange={(offsetProgress, absoluteProgress) => {
          setCurrentIndex(Math.round(absoluteProgress));
        }}
        renderItem={({ item }) => (
          <View className="self-center ml-3 mx-5 w-full">
            <Pressable className="w-full self-center">
              <Image
                source={{
                  uri: `${process.env.EXPO_PUBLIC_BASEURL}${item?.bannerImg}`,
                }}
                style={{
                  width: "100%",
                  height: width * 0.55,
                  borderRadius: 16,
                }}
                resizeMode="cover"
              />
            </Pressable>
          </View>
        )}
      />
      {/* ) : (
        <View className="mx-5">
          <Pressable>
            <Image
              source={{
                uri: `${process.env.EXPO_PUBLIC_URL}/${singleImg}`,
              }}
              style={{
                width: "100%",
                height: width * 0.47,
                borderRadius: 16,
              }}
              resizeMode="cover"
            />
          </Pressable>
        </View>
      )} */}
      {/* Pagination Dots */}
      {banners?.data.length > 1 && renderPaginationDots()}
    </View>
  );
}
