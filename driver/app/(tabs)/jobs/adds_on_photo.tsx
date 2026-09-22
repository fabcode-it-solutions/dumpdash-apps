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
import { useOnboardingStore } from "@/stores/onboardingStore";
import { useActionSheet } from "@expo/react-native-action-sheet";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

import { useTranslation } from "react-i18next";

const AddOnPhotosScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { showActionSheetWithOptions } = useActionSheet();
  const { t } = useTranslation();

  const updateStep = useOnboardingStore((state) => state.updateStep);
  const jobId = useOnboardingStore((state) => state.jobId);
  const jobDataById = useOnboardingStore((state) => state.jobDataById);

  const jobData = jobId ? jobDataById[jobId] : undefined;
  const previousStep = jobData?.step6 || {};

  const stairsCount = previousStep?.stairsCount || 1;
  const heavyCount = previousStep?.heavyCount || 1;
  const scatteredCount = previousStep?.scatteredCount || 1;

  const [stairsPhoto, setStairsPhoto] = useState<string | null>(null);
  const [heavyPhoto, setHeavyPhoto] = useState<string | null>(null);
  const [scatteredPhoto, setScatteredPhoto] = useState<string | null>(null);

  const ADDON_PHOTOS = LocalizedStrings.DRIVER.ADDON_PHOTOS;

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
    label,
    image,
    setImage,
  }: {
    label: string;
    image: string | null;
    setImage: (uri: string) => void;
  }) => (
    <View style={{ gap: verticalScale(8) }}>
      <ThemeText style={styles.label}>{t(label)}</ThemeText>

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
                {t(ADDON_PHOTOS.CHANGE)}
              </ThemeText>
            </View>
          </>
        ) : (
          <>
            <Image
              source={uploadIcons.uploadIcon}
              style={styles.uploadIcon}
              resizeMode="contain"
            />
            <ThemeText style={styles.tapText}>
              {t(ADDON_PHOTOS.TAP_TO_CHOOSE)}
            </ThemeText>
          </>
        )}
      </TouchableOpacity>
    </View>
  );

  const isDisabled =
    (stairsCount > 0 && !stairsPhoto) ||
    (heavyCount > 0 && !heavyPhoto) ||
    (scatteredCount > 0 && !scatteredPhoto);

  const handleSubmit = async () => {
    const data = {
      stairsPhoto,
      heavyPhoto,
      scatteredPhoto,
    };

    try {
      showToast("success", "Photos submitted successfully");
      router.push(ROUTES.APP.ADDS_ON_ALERT);
    } catch (err: any) {
      showToast("error", err?.message || "Failed to submit");
    }
  };

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.DRIVER.ADDON_PHOTOS.HEADER)}
      showAuthHeader
      showFooter={true}
    >
      <ThemeView padded style={styles.container}>
        <ThemeText style={styles.title}>{t(ADDON_PHOTOS.TITLE)}</ThemeText>

        {stairsCount > 0 && (
          <UploadBox
            label={ADDON_PHOTOS.LABELS.STAIRS}
            image={stairsPhoto}
            setImage={setStairsPhoto}
          />
        )}

        {heavyCount > 0 && (
          <UploadBox
            label={ADDON_PHOTOS.LABELS.HEAVY}
            image={heavyPhoto}
            setImage={setHeavyPhoto}
          />
        )}

        {scatteredCount > 0 && (
          <UploadBox
            label={ADDON_PHOTOS.LABELS.SCATTERED}
            image={scatteredPhoto}
            setImage={setScatteredPhoto}
          />
        )}

        <Button
          title={t(ADDON_PHOTOS.BUTTON)}
          onPress={handleSubmit}
          disabled={isDisabled}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(20) }}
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
      paddingBottom: verticalScale(120),
      gap: verticalScale(20),
    },
    title: {
      fontSize: moderateScale(24),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(32),
    },
    label: {
      fontSize: moderateScale(16),
      fontWeight: "500",
      color: theme.colors.text.secondary,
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
    uploadIcon: {
      width: moderateScale(30),
      height: moderateScale(30),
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
  });

export default AddOnPhotosScreen;
