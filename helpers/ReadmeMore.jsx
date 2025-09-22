import { useState } from "react";
import { Text, View } from "react-native";

const ReadMoreText = ({
  text,
  fontName = "nunitoMedium",
  subFontName = "nunitoSemiBold",
  styles,
  hideShowMore = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const toggleExpanded = () => setExpanded(!expanded);

  const shouldShowReadMore = text?.length > 100;
  const displayText =
    expanded || !shouldShowReadMore ? text : text.slice(0, 100) + "...";

  return (
    <View>
      <Text
        className={`font-${fontName} ${styles}`}
        // style={{ color: "#666", fontSize: 14, lineHeight: 20 }}
      >
        {displayText}
        {shouldShowReadMore && (
          <Text
            onPress={toggleExpanded}
            className={`font-${subFontName} text-primary`}
          >
            {expanded ? " Show Less" : " Read More"}
          </Text>
        )}
      </Text>
    </View>
  );
};

export default ReadMoreText;
