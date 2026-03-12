import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { useErrModal } from "../context/errormodalcontext";
import {
  AllBannersApi,
  GetTodayBookingsApi,
  GetVideoSessionsApi,
  GetYogaSessionsApi,
  KYCStatusApi,
  RemainderDaysApi,
  SubscriptionStatusApi,
} from "../services/calls"; // adjust import paths

export function useDashboardData() {
  const { showError } = useErrModal();
  const [showLoading, setShowLoading] = useState(false);

  const { data: banners, refetch: BannerRefetch } = useQuery({
    queryKey: ["AllBanners"],
    queryFn: AllBannersApi,
  });
  const { data: KYCStatusdata, refetch: KYCrefetch } = useQuery({
    queryKey: ["KYCstatus"],
    queryFn: KYCStatusApi,
  });

  const {
    data: subscriptionstatus,
    isLoading: load1,
    refetch: SubRefetch,
    isError,
    error: subscriptionError,
  } = useQuery({
    queryKey: ["subscriptionstatus"],
    queryFn: SubscriptionStatusApi,
  });

  const {
    data: yogasessions,
    isLoading: load2,
    refetch: YogaRefetch,
  } = useQuery({
    queryKey: ["yogasessions"],
    queryFn: GetYogaSessionsApi,
  });
  const {
    data: videosessions,
    isLoading: load4,
    refetch: VideoRefetch,
  } = useQuery({
    queryKey: ["videosessions"],
    queryFn: GetVideoSessionsApi,
  });

  const {
    data: todaybookings,
    isLoading: load3,
    refetch: TodayRefetch,
  } = useQuery({
    queryKey: ["todaybookings"],
    queryFn: GetTodayBookingsApi,
  });

  const { data: remainderdays, refetch: refetchRemainderDays } = useQuery({
    queryKey: ["remainderdays"],
    queryFn: RemainderDaysApi,
    enabled: subscriptionstatus?.data?.subscriptions?.length > 0,
  });

  useEffect(() => {
    async function fun() {
      if (
        subscriptionError?.data?.response?.data?.message === "User not found"
      ) {
        router.replace("/(home)");
      }
    }
    fun();
  }, [subscriptionError]);

  // Handle errors centrally
  useEffect(() => {
    const statuses = [
      subscriptionstatus?.status,
      todaybookings?.status,
      yogasessions?.status,
    ];
    const loadingStates =
      subscriptionstatus?.isPending ||
      todaybookings?.isPending ||
      yogasessions?.isPending;

    if (statuses.includes(500)) {
      showError("Internal Server Error");
    }
    if (statuses.includes(401)) {
      showError("User not found");
    }
    if (statuses.includes(502)) {
      showError("Bad Gateway");
    }
  }, [
    subscriptionstatus?.status,
    todaybookings?.status,
    yogasessions?.status,
    showError,
  ]);

  // Handle loading modal for 5 seconds

  async function RefetchHome() {
    await SubRefetch();
    await YogaRefetch();
    await TodayRefetch();
    await VideoRefetch();
    await KYCrefetch();
    await BannerRefetch();
  }
  return {
    KYCStatusdata,
    subscriptionstatus,
    yogasessions,
    videosessions,
    todaybookings,
    remainderdays,
    refetchRemainderDays,
    showLoading,
    RefetchHome,
    banners,
    loading:load3
  };
}
