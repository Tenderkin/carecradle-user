import { Text, View } from "react-native";

export const PaymentSummaryModal = ({
  pricePerDay = "9",
  numberOfDays = "19",
  gstPercentage = "18",
  title = "Payment Summary",
  desc = "",
  totalAmount = "0",
  baseAmount = "0",
  gstAmount = "0",
}) => {
  const formatCurrency = (amount) => {
    const numericAmount = parseFloat(amount) || 0;
    return `₹${numericAmount.toFixed(2)}`;
  };

  const days = parseInt(numberOfDays) || 0;

  return (
    <View className="bg-white p-4 mx-4 rounded-lg">
      <Text className="font-nunitoMedium text-[18px]">{title}</Text>
      {desc && <Text className="text-sm text-[#777777] mt-1">{desc}</Text>}

      <View className="mt-4 gap-y-3">
        {/* Price Per Day */}
        <View className="flex flex-row justify-between items-center">
          <Text className="text-[15px] text-[#555555]">Price per day</Text>
          <Text className="text-[15px] font-nunitoMedium text-[#252525]">
            {formatCurrency(pricePerDay)}
          </Text>
        </View>

        {/* Number of Days */}
        <View className="flex flex-row justify-between items-center">
          <Text className="text-[15px] text-[#555555]">Number of days</Text>
          <Text className="text-[15px] font-nunitoMedium text-[#252525]">
            {days} {days === 1 ? "day" : "days"}
          </Text>
        </View>

        {/* Subtotal */}
        <View className="flex flex-row justify-between items-center">
          <Text className="text-[15px] text-[#555555]">Subtotal</Text>
          <Text className="text-[15px] font-nunitoMedium text-[#252525]">
            {formatCurrency(baseAmount)}
          </Text>
        </View>

        {/* GST */}
        <View className="flex flex-row justify-between items-center">
          <Text className="text-[15px] text-[#555555]">
            GST ({gstPercentage}%)
          </Text>
          <Text className="text-[15px] font-nunitoMedium text-[#252525]">
            {formatCurrency(gstAmount)}
          </Text>
        </View>

        {/* Divider */}
        <View className="border-t border-[#E5E5E5] my-1" />

        {/* Total Amount */}
        <View className="flex flex-row justify-between items-center bg-[#DDE0FF] p-3 rounded-lg">
          <Text className="text-[16px] font-nunitoMedium text-primary">
            Total Amount
          </Text>
          <Text className="text-[18px] font-nunitoMedium text-primary">
            {formatCurrency(totalAmount)}
          </Text>
        </View>
      </View>
    </View>
  );
};
