import { uploadIcons } from "@/assets/images/upload";
import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useJobStore } from "@/stores/jobStore";
import { useOnboardingStore } from "@/stores/onboardingStore";
import { useActionSheet } from "@expo/react-native-action-sheet";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

const PhotosLoadedTruckRequiredScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { uploadMedia } = useOnboardingStore();
  const { uploadTruckLoadedPhotos } = useJobStore();
  const { showActionSheetWithOptions } = useActionSheet();

  const [fullViewPhoto, setFullViewPhoto] = useState<string | null>(null);
  const [closeUpPhoto, setCloseUpPhoto] = useState<string | null>(null);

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
    title,
    image,
    setImage,
  }: {
    title: string;
    image: string | null;
    setImage: (uri: string) => void;
  }) => (
    <View style={{ gap: verticalScale(8) }}>
      <ThemeText style={styles.sectionTitle}>{title}</ThemeText>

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
    </View>
  );

  //   const handleContinue = async () => {
  //   try {
  //     if (!fullViewPhoto || !closeUpPhoto) {
  //       showToast("error", "Please upload both photos");
  //       return;
  //     }

  //     const fullViewForm = new FormData();
  //     fullViewForm.append("file", {
  //       uri: fullViewPhoto,
  //       name: "full-view.jpg",
  //       type: "image/jpeg",
  //     } as any);

  //     const closeUpForm = new FormData();
  //     closeUpForm.append("file", {
  //       uri: closeUpPhoto,
  //       name: "close-up.jpg",
  //       type: "image/jpeg",
  //     } as any);

  //     const fullViewUrl = await uploadMedia(fullViewForm);
  //     const closeUpUrl = await uploadMedia(closeUpForm);

  //     await uploadTruckLoadedPhotos(jobId, fullViewUrl, closeUpUrl);

  //     router.push(ROUTES.APP.ITEMS_PICKED);
  //   } catch (error) {
  //     showToast("error", "Failed to upload photos");
  //   }
  // };

  const handleContinue = () => {
    if (!fullViewPhoto || !closeUpPhoto) {
      showToast("error", "Please upload both photos");
      return;
    }

    router.push(ROUTES.APP.ITEMS_PICKED);
  };

  const isDisabled = !fullViewPhoto || !closeUpPhoto;

  return (
    <ScreenLayout
      headerTitle="Photos Loaded Truck"
      showAuthHeader
      showFooter={false}
    >
      <ThemeView padded style={styles.container}>
        <UploadBox
          title="Full View"
          image={fullViewPhoto}
          setImage={setFullViewPhoto}
        />

        <UploadBox
          title="Close-Up"
          image={closeUpPhoto}
          setImage={setCloseUpPhoto}
        />

        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={isDisabled}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(30) }}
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
      gap: verticalScale(22),
    },

    sectionTitle: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: theme.colors.text.secondary,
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
  });

export default PhotosLoadedTruckRequiredScreen;
