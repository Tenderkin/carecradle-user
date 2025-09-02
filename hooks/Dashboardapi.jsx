import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useErrModal } from "../context/errormodalcontext";
import {
  GetTodayBookingsApi,
  GetYogaSessionsApi,
  KYCStatusApi,
  RemainderDaysApi,
  SubscriptionStatusApi,
} from "../services/calls"; // adjust import paths

export function useDashboardData() {
  const { showError } = useErrModal();
  const { data: KYCStatusdata } = useQuery({
    queryKey: ["KYCstatus"],
    queryFn: KYCStatusApi,
  });

  const { data: subscriptionstatus } = useQuery({
    queryKey: ["subscriptionstatus"],
    queryFn: SubscriptionStatusApi,
  });

  const { data: yogasessions } = useQuery({
    queryKey: ["yogasessions"],
    queryFn: GetYogaSessionsApi,
  });

  const { data: todaybookings } = useQuery({
    queryKey: ["todaybookings"],
    queryFn: GetTodayBookingsApi,
  });

  const { data: remainderdays, refetch: refetchRemainderDays } = useQuery({
    queryKey: ["remainderdays"],
    queryFn: RemainderDaysApi,
    enabled: subscriptionstatus?.data?.subscriptions?.length > 0,
  });

  // Handle errors centrally
  useEffect(() => {
    const statuses = [
      subscriptionstatus?.status,
      todaybookings?.status,
      yogasessions?.status,
    ];

    if (statuses.includes(500)) {
      showError("Internal Server Error");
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

  return {
    KYCStatusdata,
    subscriptionstatus,
    yogasessions,
    todaybookings,
    remainderdays,
    refetchRemainderDays,
  };
}
