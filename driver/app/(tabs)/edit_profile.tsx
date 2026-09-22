import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { showToast } from "@/components/ui/Toast";
import { profileSchema } from "@/services/schema/profileSchema";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useOnboardingStore } from "@/stores/onboardingStore";
import { useProfileStore } from "@/stores/profileStore";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { z } from "zod";

type ProfileFormValues = z.infer<typeof profileSchema>;

const DEFAULT_DUMMY_IMAGE = "https://picsum.photos/200/300";

const EditProfileScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const profileData = useProfileStore((state) => state.profileData);
  const loggedInUser = profileData?.user;
  const addresses = profileData?.addresses;

  const defaultAddress = addresses?.find((a) => a.isDefault) || addresses?.[0];

  const { uploadMedia } = useOnboardingStore();
  const { isLoading, updateProfile } = useProfileStore((state) => state);

  const isLoadingOnboarding = useOnboardingStore((state) => state.isLoading);

  const [image, setImage] = useState<string | null>(null);
  const [initialImageUrl, setInitialImageUrl] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isValid },
    reset,
    watch,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      vehicleType: "",
      licensePlate: "",
    },
  });

  const watchedValues = watch();

  /* ---------------- Prefill Form ---------------- */
  useEffect(() => {
    if (!loggedInUser) return;

    reset({
      name: loggedInUser?.fullName || "",
      email: loggedInUser?.email || "",
      phone: loggedInUser?.phoneNumber || "",
    });

    const savedProfileImage = loggedInUser?.profileAvatarUrl || null;

    setImage(savedProfileImage);
    setInitialImageUrl(savedProfileImage);
  }, [loggedInUser, defaultAddress, reset]);

  /* ---------------- Permissions ---------------- */
  useEffect(() => {
    (async () => {
      const mediaStatus =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (mediaStatus.status !== "granted") {
        showToast("error", "Media library permission denied");
      }
    })();
  }, []);

  /* ---------------- Pick Image (Gallery Only) ---------------- */
  const pickImage = async () => {
    if (isLoading) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  /* ---------------- Detect Form Changes ---------------- */
  const isFormChanged = useMemo(() => {
    if (!loggedInUser) return false;

    const initialName = loggedInUser?.fullName || "";
    const initialEmail = loggedInUser?.email || "";
    const initialPhone = loggedInUser?.phoneNumber || "";

    const isImageChanged = image !== initialImageUrl;

    return (
      watchedValues.name !== initialName ||
      watchedValues.email !== initialEmail ||
      watchedValues.phone !== initialPhone ||
      isImageChanged
    );
  }, [
    watchedValues.name,
    watchedValues.email,
    watchedValues.phone,
    image,
    initialImageUrl,
    loggedInUser,
  ]);

  /* ---------------- Upload Profile Image If Needed ---------------- */
  const uploadProfileImageIfNeeded = async (): Promise<string | null> => {
    if (!image) return null;

    // already uploaded url
    if (!image.startsWith("file://")) {
      return image;
    }

    const formData = new FormData();
    formData.append("files", {
      uri: image,
      type: "image/jpeg",
      name: image.split("/").pop() || "profile.jpg",
    } as any);

    formData.append("mediaCategory", "profile_avatar");

    const uploadRes = await uploadMedia(formData);

    if (!uploadRes) {
      throw new Error("Failed to upload profile image");
    }

    return uploadRes;
  };

  /* ---------------- Save Changes ---------------- */
  const onSaveChanges = async (data: ProfileFormValues) => {
    try {
      if (!loggedInUser?.id) {
        showToast("error", "User not found");
        return;
      }

      let profileImageUrl = initialImageUrl;
      let uploadRes: { imageUrl?: string; mediaId?: string } | null = null;

      // ✅ upload only if user selected a NEW image
      if (image && image.startsWith("file://") && image !== initialImageUrl) {
        uploadRes = await uploadProfileImageIfNeeded();
        profileImageUrl = uploadRes?.imageUrl || profileImageUrl;
      }

      console.log("Upload Response:", uploadRes);
      const payload: any = {
        fullName: data.name,
        email: data.email,
        phoneNumber: data.phone,
        profileAvatarRef: uploadRes?.mediaId,
      };

      await updateProfile(payload);

      // update local state
      setInitialImageUrl(profileImageUrl || null);
      setImage(profileImageUrl || null);

      showToast("success", "Profile updated successfully");
      router.back();
    } catch (err: any) {
      console.log("Update Profile Error:", err);
      showToast("error", err?.message || "Failed to update profile");
    }
  };

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.PROFILE.EDIT_PROFILE)}
      showAuthHeader
      showFooter={false}
      // showLoader={isLoading}
    >
      <ThemeView padded style={styles.contentContainer}>
        {/* Profile Image Circle with Overlay */}
        <TouchableOpacity
          style={styles.imageWrapper}
          onPress={pickImage}
          activeOpacity={0.8}
        >
          <View style={styles.imageInner}>
            <Image
              source={{ uri: image || DEFAULT_DUMMY_IMAGE }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
          {/* Overlay like upload picture */}
          <View style={styles.changeOverlay}>
            <Ionicons
              name="camera-outline"
              size={moderateScale(18)}
              color="#fff"
            />

            {/* <ThemeText style={styles.changeText}>{t("Change Photo")}</ThemeText> */}
          </View>
        </TouchableOpacity>

        {/* Inputs */}
        <Input
          control={control}
          name="name"
          label={t(LocalizedStrings.PROFILE.FIELDS.NAME)}
          placeholder={t(LocalizedStrings.PLACEHOLDER.NAME)}
        />

        <Input
          control={control}
          name="email"
          label={t(LocalizedStrings.PROFILE.FIELDS.EMAIL)}
          placeholder={t(LocalizedStrings.PLACEHOLDER.EMAIL)}
          keyboardType="email-address"
          autoCapitalize="none"
          sanitizeText={(text) => text.replace(/\s/g, "").toLowerCase()}
        />

        <Input
          control={control}
          name="phone"
          label={t(LocalizedStrings.PROFILE.FIELDS.PHONE)}
          placeholder={t(LocalizedStrings.PLACEHOLDER.PHONE)}
          keyboardType="phone-pad"
          sanitizeText={(text) => text.replace(/[^0-9+()\-\s]/g, "")}
        />

        <Input
          control={control}
          name="vehicleType"
          label="Vehicle Type"
          placeholder="Vehicle Type"
        />

        <Input
          control={control}
          name="licensePlate"
          label="License Plate"
          placeholder="License Plate"
          keyboardType="phone-pad"
          sanitizeText={(text) => text.replace(/[^0-9+()\-\s]/g, "")}
        />
        {/* Save Button */}
        <Button
          title={t(LocalizedStrings.PROFILE.SAVE_CHANGES)}
          onPress={handleSubmit(onSaveChanges)}
          loading={isLoadingOnboarding || isLoading}
          disabled={
            !isValid || isLoadingOnboarding || isLoading || !isFormChanged
          }
          size="large"
          fullWidth
          fontSize={moderateScale(16)}
          style={{ marginTop: verticalScale(16) }}
        />
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      marginTop: verticalScale(16),
      gap: verticalScale(12),
    },

    imageWrapper: {
      width: moderateScale(110),
      height: moderateScale(110),
      borderRadius: moderateScale(110),
      overflow: "visible",
      backgroundColor: "#D3D3D3",
      justifyContent: "center",
      alignItems: "center",
      alignSelf: "center",
      marginBottom: verticalScale(20),
    },

    imageInner: {
      width: "100%",
      height: "100%",
      borderRadius: moderateScale(110),
      overflow: "hidden", // ✅ keep image circle
    },

    image: {
      width: "100%",
      height: "100%",
      borderRadius: moderateScale(110),
    },

    changeOverlay: {
      position: "absolute",
      bottom: 2, // ✅ little down outside
      right: 3, // ✅ little outside
      width: moderateScale(40),
      height: moderateScale(40),
      borderRadius: moderateScale(20),
      backgroundColor: "#FA6600",
      alignItems: "center",
      justifyContent: "center",
    },

    changeText: {
      fontSize: moderateScale(11),
      color: "#fff",
      fontWeight: "500",
    },
  });

export default EditProfileScreen;
