import { uploadIcons } from "@/assets/images/upload";
import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useJobStore } from "@/stores/jobStore";
import { useActionSheet } from "@expo/react-native-action-sheet";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

import { useTranslation } from "react-i18next";

const PickupPhotoScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { showActionSheetWithOptions } = useActionSheet();
  const { t } = useTranslation();
  const { jobId } = useLocalSearchParams<{ jobId: string }>();
  const { uploadPickupPhoto, addOnRequests, setHasAddOnRequest } =
    useJobStore();
  const hasAddOn = jobId ? addOnRequests[jobId] : false;
  console.log("Cehcled", t(LocalizedStrings.DRIVER.PICKUP_PHOTO.POINTS));

  const [photo1, setPhoto1] = useState<string | null>(null);
  const [photo2, setPhoto2] = useState<string | null>(null);

  const showAddOn = photo1 || photo2;

  useEffect(() => {
    (async () => {
      await ImagePicker.requestCameraPermissionsAsync();
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    })();
  }, []);

  const pickImage = async (setter: (uri: string) => void) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setter(result.assets[0].uri);
    }
  };

  const takePhoto = async (setter: (uri: string) => void) => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setter(result.assets[0].uri);
    }
  };

  const openActionSheet = (setter: (uri: string) => void) => {
    const options = [
      t(LocalizedStrings.MEDIA.TAKE_PHOTO),
      t(LocalizedStrings.MEDIA.CHOOSE_GALLERY),
      t(LocalizedStrings.MEDIA.CANCEL),
    ];
    const cancelButtonIndex = 2;

    showActionSheetWithOptions(
      { options, cancelButtonIndex },
      (selectedIndex?: number) => {
        switch (selectedIndex) {
          case 0:
            takePhoto(setter);
            break;
          case 1:
            pickImage(setter);
            break;
          default:
            break;
        }
      },
    );
  };

  const UploadBox = ({
    image,
    setImage,
  }: {
    image: string | null;
    setImage: (uri: string) => void;
  }) => (
    <TouchableOpacity
      style={styles.uploadBox}
      onPress={() => openActionSheet(setImage)}
      activeOpacity={0.85}
    >
      {image ? (
        <>
          <Image source={{ uri: image }} style={styles.image} />
          <View style={styles.changeOverlay}>
            <Ionicons name="camera-outline" size={18} color="#fff" />
            <ThemeText style={styles.changeText}>
              {t(LocalizedStrings.DRIVER.PICKUP_PHOTO.CHANGE)}
            </ThemeText>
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
            {t(LocalizedStrings.DRIVER.PICKUP_PHOTO.TAP_PHOTO)}
          </ThemeText>
        </>
      )}
    </TouchableOpacity>
  );

  // Original async version is commented out, kept as requested
  // const handleContinue = async () => {
  //   if (!photo1 || !photo2) {
  //     showToast("error", LocalizedStrings.DRIVER.PICKUP_PHOTO.PHOTO_ERROR);
  //     return;
  //   }
  //   try {
  //     await uploadPickupPhoto({
  //       jobId: "JOB_ID_HERE",
  //       photo1,
  //       photo2,
  //     });
  //     router.push(ROUTES.APP.ADDS_ON_NEEDED);
  //   } catch (error: any) {
  //     showToast("error", error.message);
  //   }
  // };

  const handleContinue = () => {
    if (!photo1 || !photo2) {
      showToast("error", t(LocalizedStrings.DRIVER.PICKUP_PHOTO.PHOTO_ERROR));
      return;
    }

    if (hasAddOn) {
      router.push(ROUTES.APP.ADDS_ON_IDENTIFIED);
    } else {
      router.push(ROUTES.APP.LOAD_STANDARD);
    }
  };

  const isDisabled = !photo1 || !photo2;

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.DRIVER.PICKUP_PHOTO.HEADER)}
      showAuthHeader
      showFooter={true}
    >
      <ThemeView padded style={styles.container}>
        {/* Title */}
        <ThemeText style={styles.title}>
          {t(LocalizedStrings.DRIVER.PICKUP_PHOTO.TITLE)}
        </ThemeText>

        {/* Upload Boxes */}
        <UploadBox image={photo1} setImage={setPhoto1} />
        <UploadBox image={photo2} setImage={setPhoto2} />

        {/* Points */}
        <View style={styles.pointsContainer}>
          {t(LocalizedStrings.DRIVER.PICKUP_PHOTO.POINTS, {
            returnObjects: true,
          }).map((point: string, index: number) => (
            <View key={index} style={styles.pointRow}>
              <Ionicons
                name="ellipse"
                size={6}
                color={theme.colors.text.secondary}
                style={{ marginTop: verticalScale(6) }}
              />
              <ThemeText style={styles.pointText}>{point}</ThemeText>
            </View>
          ))}
        </View>

        {/* Continue Button */}
        <Button
          title={t(LocalizedStrings.DRIVER.PICKUP_PHOTO.CONTINUE)}
          onPress={handleContinue}
          disabled={isDisabled}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(20) }}
        />
        {showAddOn && (
          <View style={{ marginTop: verticalScale(10), alignItems: "center" }}>
            <TouchableOpacity
              onPress={() => {
                // if (!jobId) return;
                // setHasAddOnRequest(jobId, true);
                router.push(ROUTES.APP.ADDS_ON_NEEDED);
              }}
              style={{ flexDirection: "row", alignItems: "center" }}
            >
              <Ionicons
                name="flag-outline"
                size={18}
                color="#D32F2F"
                style={{ marginRight: 6 }}
              />
              <ThemeText style={{ color: "#D32F2F", fontWeight: "600" }}>
                {t(LocalizedStrings.DRIVER.ARRIVAL_PICKUP.ADD_MISSING)}
              </ThemeText>
            </TouchableOpacity>
          </View>
        )}
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(30),
      gap: verticalScale(18),
      paddingBottom: verticalScale(120),
    },

    title: {
      fontSize: moderateScale(24),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(32),
    },

    uploadBox: {
      height: moderateScale(140),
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
      bottom: verticalScale(12),
      right: moderateScale(12),
      flexDirection: "row",
      alignItems: "center",
      gap: moderateScale(6),
      paddingVertical: verticalScale(6),
      paddingHorizontal: moderateScale(12),
      borderRadius: moderateScale(20),
      backgroundColor: "rgba(0,0,0,0.6)",
    },

    changeText: {
      fontSize: moderateScale(12),
      color: "#fff",
      fontWeight: "500",
    },

    pointsContainer: {
      marginTop: verticalScale(10),
      gap: verticalScale(8),
    },

    pointRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: moderateScale(8),
    },

    pointText: {
      flex: 1,
      fontSize: moderateScale(13),
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(18),
    },
  });

export default PickupPhotoScreen;
