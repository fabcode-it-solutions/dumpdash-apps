import { uploadIcons } from "@/assets/images/upload";
import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { useJobStore } from "@/stores/jobStore";
import { useOnboardingStore } from "@/stores/onboardingStore";
import { useActionSheet } from "@expo/react-native-action-sheet";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

const ItemsPickedScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { showActionSheetWithOptions } = useActionSheet();

  const [selectedOption, setSelectedOption] = useState<"yes" | "no" | null>(
    null,
  );
  const [photo, setPhoto] = useState<string | null>(null);
  const { uploadMedia } = useOnboardingStore();
  const { itemsPicked, addOnRequests } = useJobStore();
  const { jobId } = useLocalSearchParams<{ jobId: string }>();

  const hasAddOn = jobId ? addOnRequests[jobId] : false;

  useEffect(() => {
    (async () => {
      await ImagePicker.requestCameraPermissionsAsync();
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    })();
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const openActionSheet = () => {
    // if (isLoading) return;

    const options = ["Take Photo", "Choose from Gallery", "Cancel"];
    const cancelButtonIndex = 2;

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
      },
      (selectedIndex?: number) => {
        switch (selectedIndex) {
          case 0:
            takePhoto();
            break;
          case 1:
            pickImage();
            break;
          default:
            break;
        }
      },
    );
  };

  const handleSubmit = () => {
    if (!selectedOption) {
      showToast("error", "Please select Yes or No");
      return;
    }

    if (!photo) {
      showToast("error", "Please upload the required photo");
      return;
    }

    if (hasAddOn) {
      // ✅ Only when extra items added
      router.push(ROUTES.APP.CUSTOMER_APPROVAL);
    } else {
      // ✅ Normal flow (NO approval)
      router.push(ROUTES.APP.JOB_COMPLETED); // 👉 replace with your actual next step
    }
  };

  // const handleSubmit = async () => {
  //   try {
  //     if (!selectedOption) {
  //       showToast("error", "Please select Yes or No");
  //       return;
  //     }

  //     if (!photo) {
  //       showToast("error", "Please upload the required photo");
  //       return;
  //     }

  //     const formData = new FormData();

  //     formData.append("file", {
  //       uri: photo,
  //       name: "items-picked.jpg",
  //       type: "image/jpeg",
  //     } as any);

  //     const photoUrl = await uploadMedia(formData);

  //     await itemsPicked(jobId, selectedOption, photoUrl);

  //     router.push(ROUTES.APP.CUSTOMER_APPROVAL);
  //   } catch (error: any) {
  //     showToast("error", error.message || "Something went wrong");
  //   }
  // };

  const isDisabled = !selectedOption || !photo;

  const pricingPoints = [
    "1/4 load $64.5",
    "1/2 load $94.5",
    "3/4 load $124.5",
    "Full load $154.5",
  ];

  return (
    <ScreenLayout headerTitle="Items Picked" showAuthHeader showFooter={true}>
      <ThemeView padded style={styles.container}>
        <ThemeText style={styles.title}>
          If Items All Picked Up and{"\n"}Swept?
        </ThemeText>

        {/* Yes / No Buttons */}
        <View style={styles.optionRow}>
          <TouchableOpacity
            style={[
              styles.optionButton,
              selectedOption === "yes" && styles.optionActive,
            ]}
            onPress={() => setSelectedOption("yes")}
          >
            <ThemeText
              style={[
                styles.optionText,
                selectedOption === "yes" && styles.optionTextActive,
              ]}
            >
              Yes
            </ThemeText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionButton,
              selectedOption === "no" && styles.optionActive,
            ]}
            onPress={() => setSelectedOption("no")}
          >
            <ThemeText
              style={[
                styles.optionText,
                selectedOption === "no" && styles.optionTextActive,
              ]}
            >
              No
            </ThemeText>
          </TouchableOpacity>
        </View>

        {/* Upload */}
        <TouchableOpacity
          style={styles.uploadBox}
          onPress={openActionSheet}
          activeOpacity={0.85}
        >
          {photo ? (
            <>
              <Image source={{ uri: photo }} style={styles.image} />
              <View style={styles.changeOverlay}>
                <Ionicons name="camera-outline" size={18} color="#fff" />
                <ThemeText style={styles.changeText}>Change</ThemeText>
              </View>
            </>
          ) : (
            <>
              <View style={styles.iconCircle}>
                <Image
                  source={uploadIcons.uploadIcon}
                  style={styles.uploadIcon}
                  resizeMode="contain"
                />
              </View>
              <ThemeText style={styles.tapText}>
                Tap to choose or take a photo
              </ThemeText>
            </>
          )}
        </TouchableOpacity>

        {/* Pricing */}
        <View style={styles.pricingContainer}>
          {pricingPoints.map((item, index) => (
            <View key={index} style={styles.pointRow}>
              <Ionicons
                name="ellipse"
                size={6}
                color={theme.colors.text.secondary}
                style={styles.bulletIcon}
              />
              <ThemeText style={styles.pointText}>{item}</ThemeText>
            </View>
          ))}
        </View>

        <Button
          title={hasAddOn ? "Send For Approval" : "Continue"}
          onPress={handleSubmit}
          disabled={isDisabled}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(25) }}
        />
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(30),
      gap: verticalScale(20),
    },

    title: {
      fontSize: moderateScale(24),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(32),
    },

    optionsRow: {
      flexDirection: "row",
      gap: 12,
    },

    uploadBox: {
      height: moderateScale(150),
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(14),
      borderWidth: 1,
      borderColor: "#E5E5E5",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },

    iconCircle: {
      width: moderateScale(56),
      height: moderateScale(56),
      borderRadius: moderateScale(28),
      backgroundColor: "#fff",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: "#E0E0E0",
    },

    uploadIcon: {
      width: moderateScale(26),
      height: moderateScale(26),
    },

    tapText: {
      fontSize: moderateScale(12),
      color: theme.colors.text.primary,
      marginTop: verticalScale(8),
    },

    image: {
      width: "100%",
      height: "100%",
    },

    changeOverlay: {
      position: "absolute",
      bottom: 12,
      right: 12,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 20,
      backgroundColor: "rgba(0,0,0,0.6)",
    },

    changeText: {
      fontSize: moderateScale(12),
      color: "#fff",
      fontWeight: "500",
    },

    pricingContainer: {
      gap: verticalScale(8),
      marginTop: verticalScale(10),
    },

    optionRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: horizontalScale(12),
    },

    optionButton: {
      flex: 1,
      height: verticalScale(44),
      borderRadius: moderateScale(30),
      borderWidth: 1,
      borderColor: theme.colors.text.secondary,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "transparent",
    },

    optionActive: {
      backgroundColor: "#FA6600",
      borderColor: "#FA6600",
    },

    optionText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      fontWeight: "500",
    },

    optionTextActive: {
      color: "#fff",
      fontWeight: "600",
    },

    pointRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 8,
    },

    bulletIcon: {
      marginTop: 8,
    },

    pointText: {
      flex: 1,
      fontSize: moderateScale(13),
      color: theme.colors.text.secondary,
    },
  });

export default ItemsPickedScreen;
