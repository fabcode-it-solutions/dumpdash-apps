import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { showToast } from "@/components/ui/Toast";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Image, StyleSheet, View } from "react-native";

interface FormValues {
  feedback: string;
}

const ReviewFromCustomerScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [rating, setRating] = useState<number>(5);

  const { control, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: { feedback: "" },
  });

  const feedbackValue = watch("feedback");
  const isDisabled = !feedbackValue?.trim();

  const handlePressStar = (i: number) => {
    setRating(i);
  };

  const onSubmit = (data: FormValues) => {
    if (!data.feedback.trim()) {
      showToast("error", "Please enter feedback");
      return;
    }

    console.log("Rating:", rating);
    console.log("Feedback:", data.feedback);

    showToast("success", "Feedback reported successfully");
  };

  return (
    <ScreenLayout
      headerTitle="Review from Customer"
      showAuthHeader
      showFooter={false}
    >
      <ThemeView padded style={styles.container}>
        {/* 👤 Customer Info */}
        <View style={styles.userCard}>
          {/* Dummy Image (Replace later with real image) */}
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            style={styles.avatar}
          />

          <View>
            <ThemeText style={styles.name}>John Doe</ThemeText>
            <ThemeText style={styles.phone}>+1 234 567 890</ThemeText>
          </View>
        </View>

        {/* ⭐ Rating Section */}
        <ThemeText style={styles.ratingTitle}>Rating</ThemeText>

        <View style={styles.ratingWrapper}>
          {/* Rating Value on Left */}
          {/* Stars */}
          <View style={styles.ratingContainer}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Ionicons
                key={i}
                name={i <= rating ? "star" : "star-outline"}
                size={moderateScale(16)}
                color={i <= rating ? "#FFCC00" : "#C4C4C4"}
                style={{ marginHorizontal: moderateScale(4) }}
                onPress={() => handlePressStar(i)}
              />
            ))}
          </View>
          <ThemeText style={styles.ratingText}>({rating.toFixed(1)})</ThemeText>
        </View>

        {/* 📝 Feedback */}
        <ThemeText style={styles.feedbackLabel}>Feedback:</ThemeText>

        <Input
          control={control}
          name="feedback"
          placeholder="Write your feedback here..."
          multiline
          containerStyle={{ marginBottom: verticalScale(24) }}
          inputStyle={styles.textArea}
        />

        {/* 🚩 Report Button */}
        <Button
          title="Report Feedback"
          onPress={handleSubmit(onSubmit)}
          size="large"
          fullWidth
          fontSize={moderateScale(16)}
          disabled={isDisabled}
        />
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(40),
    },

    userCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#F5F5F5",
      padding: moderateScale(16),
      borderRadius: moderateScale(14),
      marginBottom: verticalScale(30),
    },

    avatar: {
      width: moderateScale(50),
      height: moderateScale(50),
      borderRadius: moderateScale(25),
      marginRight: horizontalScale(14),
    },

    name: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: theme.colors.text.primary,
      marginBottom: verticalScale(4),
    },

    phone: {
      fontSize: moderateScale(14),
      color: theme.colors.text.primary,
    },

    ratingTitle: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      marginBottom: verticalScale(6),
      color: theme.colors.text.secondary,
    },

    ratingWrapper: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: verticalScale(24),
    },

    ratingContainer: {
      flexDirection: "row",
      //   marginLeft: horizontalScale(10),
    },

    ratingText: {
      fontSize: moderateScale(12),
      color: theme.colors.text.secondary,
    },

    feedbackLabel: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      marginBottom: verticalScale(10),
      color: theme.colors.text.secondary,
    },

    textArea: {
      minHeight: verticalScale(100),
      textAlignVertical: "top",
    },
  });

export default ReviewFromCustomerScreen;
