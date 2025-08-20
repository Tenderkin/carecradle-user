import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Dimensions, Text, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { PackageCard } from "./packagecard";

const imagesdata = [
    {
        id: 1,
        title: "Spicy Chicken Pizza",
        subtitle: "Your Order Is Preparing",
    },
    {
        id: 2,
        title: "Margherita Pizza",
        subtitle: "Order Confirmed",
    },
    {
        id: 3,
        title: "Pepperoni Pizza",
        subtitle: "Out for Delivery",
    },
];

export default function AllPackagesCarosual({ hideCarosual }) {
    const { width } = Dimensions.get("window");
    const isTablet = width >= 768; // Adjust based on your design breakpoints
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardHeight, setCardHeight] = useState(0);
    const renderPaginationDots = () => {
        return (
            <View className="flex-row justify-center items-center mt-3 space-x-1 gap-x-1">
                {imagesdata.map((_, index) => (
                    <View
                        key={index}
                        className={`h-2 rounded-full ${index === currentIndex ? "bg-gray-500 w-4" : "bg-gray-300 w-2"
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
                data={imagesdata}
                scrollAnimationDuration={3000}
                mode="parallax"
                pagingEnabled={true}
                autoPlayInterval={3000}
                modeConfig={{
                    parallaxScrollingOffset: 40,
                    parallaxScrollingScale: 0.9,
                }}
                onSnapToItem={(index) => setCurrentIndex(index)}
                renderItem={({ item }) =>
                    <View onLayout={(e) => setCardHeight(e.nativeEvent.layout.height)}>
                        <PackageCard />
                    </View>}
            />


            {/* Pagination Dots */}
            {renderPaginationDots()}
        </View>
    );
}
