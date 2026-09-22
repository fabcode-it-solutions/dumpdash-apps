import { uploadIcons } from "@/assets/images/upload";
import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import CheckBox from "@/components/ui/check-box";
import Input from "@/components/ui/input";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { driverApplicationSchema } from "@/services/schema/driverApplicationSchema";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useOnboardingStore } from "@/stores/onboardingStore";
import { useActionSheet } from "@expo/react-native-action-sheet";
import Ionicons from "@expo/vector-icons/Ionicons";
import { zodResolver } from "@hookform/resolvers/zod";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { z } from "zod";

type FormValues = z.infer<typeof driverApplicationSchema>;

const DriverApplicationScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { showActionSheetWithOptions } = useActionSheet();
  const { t } = useTranslation();

  const { uploadMedia, isLoading, submitDriverApplication } =
    useOnboardingStore();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isValid },
  } = useForm<FormValues>({
    resolver: zodResolver(driverApplicationSchema),
    mode: "onChange",
  });

  const vehicleType = watch("vehicleType");

  useEffect(() => {
    (async () => {
      await ImagePicker.requestMediaLibraryPermissionsAsync();
      await ImagePicker.requestCameraPermissionsAsync();
    })();
  }, []);

  const pickImage = async (field: keyof FormValues) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      uploadAndSet(result.assets[0].uri, field);
    }
  };

  const takePhoto = async (field: keyof FormValues) => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      uploadAndSet(result.assets[0].uri, field);
    }
  };

  const openActionSheet = (field: keyof FormValues) => {
    if (isLoading) return;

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
            takePhoto(field);
            break;
          case 1:
            pickImage(field);
            break;
        }
      },
    );
  };

  const uploadAndSet = async (uri: string, field: keyof FormValues) => {
    const formData = new FormData();

    formData.append("files", {
      uri,
      type: "image/jpeg",
      name: uri.split("/").pop() || "upload.jpg",
    } as any);

    try {
      setValue(field, uri, { shouldValidate: true });
    } catch (err: any) {
      showToast("error", err?.message || "Upload failed");
    }
  };

  const UploadBox = ({
    label,
    fieldName,
  }: {
    label: string;
    fieldName: keyof FormValues;
  }) => {
    const image = watch(fieldName);

    return (
      <View style={styles.uploadSection}>
        <ThemeText style={styles.uploadSectionLabel}>{label}</ThemeText>

        <TouchableOpacity
          style={styles.uploadWrapper}
          onPress={() => openActionSheet(fieldName)}
          activeOpacity={0.85}
        >
          {image ? (
            <>
              <Image source={{ uri: image }} style={styles.uploadedImage} />

              <View style={styles.changeOverlay}>
                <Ionicons
                  name="camera-outline"
                  size={moderateScale(18)}
                  color="#fff"
                />

                <ThemeText style={styles.changeText}>
                  {t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.CHANGE)}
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

              <ThemeText style={styles.subLabel}>
                {t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.TAP_UPLOAD)}
              </ThemeText>
            </>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const message = await submitDriverApplication(data);

      showToast("success", message);

      router.push(ROUTES.AUTH.BACKGROUND_CHECK);
    } catch (err: any) {
      showToast("error", err.message);
    }
  };

  return (
    <ScreenLayout
      showAuthHeader
      headerTitle={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.TITLE)}
      showFooter={false}
    >
      <ThemeView padded style={styles.contentContainer}>
        <Input
          control={control}
          name="fullName"
          label={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.FULL_NAME)}
          placeholder={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.FULL_NAME)}
        />

        <Input
          control={control}
          name="email"
          label={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.EMAIL)}
          placeholder={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.EMAIL)}
        />
        <Input
          control={control}
          name="phone"
          label={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.PHONE)}
          keyboardType="phone-pad"
          placeholder={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.PHONE)}
          sanitizeText={(text) => text.replace(/[^0-9]/g, "")}
        />

        <Input
          control={control}
          name="password"
          placeholder={t(LocalizedStrings.PLACEHOLDER.PASSWORD)}
          secureTextEntry
        />

        <Input
          control={control}
          name="city"
          label={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.CITY)}
          placeholder={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.CITY)}
        />

        <ThemeText style={styles.sectionLabel}>
          {t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.VEHICLE_TYPE)}
        </ThemeText>

        <View style={styles.checkboxRow}>
          {[
            t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.TRUCK),
            t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.TRAILER),
          ].map((type) => (
            <View key={type} style={styles.checkboxItem}>
              <CheckBox
                label={type}
                checked={vehicleType === type}
                onChange={() =>
                  setValue("vehicleType", type, { shouldValidate: true })
                }
              />
            </View>
          ))}
        </View>

        <UploadBox
          label={t(
            LocalizedStrings.DRIVER.DRIVER_APPLICATION.UPLOAD_TRUCK_PHOTO,
          )}
          fieldName="truckPhoto"
        />

        <UploadBox
          label={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.UPLOAD_LICENSE)}
          fieldName="drivingLicense"
        />

        <UploadBox
          label={t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.UPLOAD_INSURANCE)}
          fieldName="insuranceProof"
        />

        <ThemeText style={styles.pickupText}>
          {t(LocalizedStrings.DRIVER.DRIVER_APPLICATION.PICKUP_RADIUS)}
        </ThemeText>

        <Button
          title={t(LocalizedStrings.EXTRAS.CONTINUE)}
          onPress={() => router.push(ROUTES.AUTH.BACKGROUND_CHECK)}
          loading={isLoading}
          disabled={!isValid || isLoading}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(24) }}
        />
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      paddingTop: verticalScale(40),
      gap: verticalScale(16),
    },

    sectionLabel: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
    },

    checkboxRow: {
      flexDirection: "row",
      justifyContent: "space-between",
    },

    checkboxItem: {
      flex: 1,
    },

    uploadSection: {
      marginTop: verticalScale(5),
      gap: verticalScale(8),
    },

    uploadSectionLabel: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
    },

    uploadWrapper: {
      alignItems: "center",
      justifyContent: "center",
      height: moderateScale(120),
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(14),
      borderWidth: 1,
      borderColor: "#E5E5E5",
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

    subLabel: {
      fontSize: moderateScale(12),
      color: theme.colors.text.secondary2,
      marginTop: verticalScale(6),
    },

    uploadedImage: {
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

    pickupText: {
      color: theme.colors.text.secondary,
      fontSize: moderateScale(16),
      textAlign: "center",
    },
  });

export default DriverApplicationScreen;
