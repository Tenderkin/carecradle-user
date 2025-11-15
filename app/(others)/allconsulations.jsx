import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";
import CustomHeader from "../../components/customHeader";
import { JoinYogaSession } from "../../components/home/yogasession";
import { GetVideoSessionsApi } from "../../services/calls";

export default function Allconsulations() {
    const {
        data: videosessions,
        isLoading: load4,
        refetch: VideoRefetch,
    } = useQuery({
        queryKey: ["videosessions"],
        queryFn: GetVideoSessionsApi,
    });
    const today = new Date().toISOString().split("T")[0];

    // Filter  consultations
    const pastConsultations =
        videosessions?.data?.consultations


    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = async () => {
        setRefreshing(true);
        await VideoRefetch()
        setRefreshing(false)

    };


    return (
        <View className="flex-1 bg-[#f8f8ff]">
            <CustomHeader title="Video Consultations" />

            <FlatList
                data={pastConsultations}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
                renderItem={({ item }) => (
                    <JoinYogaSession data={item} videocall={true} completed={item?.date < today} />
                )}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={["#5F47FF"]}
                    />
                }

                // ✅ Empty state component
                ListEmptyComponent={() => (
                    <View className="flex-1 items-center justify-center px-6 py-20">
                        <View className="bg-gray-50 rounded-2xl p-8 items-center max-w-sm">
                            {/* Heading */}
                            <Text className="text-gray-900 text-xl font-semibold mb-2 text-center">
                                No Video Consultations
                            </Text>

                            {/* Description */}
                            <Text className="text-gray-500 text-center text-base leading-relaxed">
                                You don't have any video consultations scheduled at the moment.
                            </Text>
                        </View>
                    </View>
                )}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}
