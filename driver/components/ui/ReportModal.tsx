import Button from "@/components/ui/button";
import { showToast } from "@/components/ui/Toast";
import { reportSchema } from "@/services/schema/reportSchema";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { useAuthStore } from "@/stores/authStore";
import { useOnboardingStore } from "@/stores/onboardingStore";
import { useProfileStore } from "@/stores/profileStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { zodResolver } from "@hookform/resolvers/zod";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { z } from "zod";
import { Select, SelectOption } from "./select";

export type ReportFormValues = z.infer<typeof reportSchema>;

interface ReportModalProps {
  visible: boolean;
  onClose: () => void;
  containerStyle?: ViewStyle;
}

const ReportModal = ({
  visible,
  onClose,
  containerStyle,
}: ReportModalProps) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { loggedInUser } = useAuthStore();
  const { createReport, isLoading } = useProfileStore();
  const { uploadMedia } = useOnboardingStore();

  const [uploading, setUploading] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);

  const reportOptions: SelectOption<string>[] = [
    { label: t(LocalizedStrings.REPORT_MODAL.OPTION_SPAM), value: "spam" },
    {
      label: t(LocalizedStrings.REPORT_MODAL.OPTION_ABUSIVE),
      value: "abusive",
    },
    {
      label: t(LocalizedStrings.REPORT_MODAL.OPTION_INAPPROPRIATE),
      value: "inappropriate",
    },
    { label: t(LocalizedStrings.REPORT_MODAL.OPTION_SCAM), value: "scam" },
    { label: t(LocalizedStrings.REPORT_MODAL.OPTION_OTHER), value: "other" },
  ];

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { isValid },
  } = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
    mode: "onChange",
    defaultValues: {
      reason: "",
      description: "",
      photoUri: "",
    },
  });

  const reason = watch("reason");
  const description = watch("description");
  const photoUri = watch("photoUri");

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

  /* ---------------- Pick & Upload Photo ---------------- */
  const pickAndUploadImage = async () => {
    try {
      if (uploading || isLoading) return;

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

      if (result.canceled) return;

      const localUri = result.assets[0].uri;

      // show preview instantly
      setValue("photoUri", localUri);

      setUploading(true);

      const formData = new FormData();
      formData.append("files", {
        uri: localUri,
        type: "image/jpeg",
        name: localUri.split("/").pop() || "report.jpg",
      } as any);

      const uploadRes = await uploadMedia(formData);

      console.log("Report Image Upload Response:", uploadRes);

      // based on your profile upload logic, uploadRes can be direct object or url
      const finalUrl =
        uploadRes?.imageUrl || uploadRes?.url || uploadRes || null;

      if (!finalUrl) {
        throw new Error("Failed to upload image");
      }

      setUploadedImageUrl(finalUrl);
      setUploading(false);
    } catch (err: any) {
      console.log("Upload Error:", err);
      setUploading(false);
      showToast("error", err?.message || "Failed to upload image");
    }
  };

  /* ---------------- Submit Report ---------------- */
  const handleReportSubmit = async (data: ReportFormValues) => {
    if (!loggedInUser?.id) {
      showToast("error", "User not found");
      return;
    }

    try {
      const evidenceUrls = uploadedImageUrl ? [uploadedImageUrl] : [];

      const msg = await createReport({
        entityType: "user",
        entityId: loggedInUser.id,
        reason: data.reason,
        description: data.description,
        scope: "CUSTOMER",
        evidenceUrls,
      });

      showToast("success", msg);
      reset();
      setUploadedImageUrl(null);
      onClose();
    } catch (err: any) {
      showToast("error", err?.message || "Failed to submit report");
    }
  };

  /* ---------------- Close Handler ---------------- */
  const handleClose = () => {
    reset();
    setUploadedImageUrl(null);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.modalContainer, containerStyle]}>
          {/* Close Icon */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={handleClose}
            accessibilityRole="button"
          >
            <Ionicons
              name="close-outline"
              size={moderateScale(24)}
              color="#1D2844"
            />
          </TouchableOpacity>

          <Select
            control={control}
            name="reason"
            label={t(LocalizedStrings.REPORT_MODAL.REASON_LABEL)}
            placeholder={t(LocalizedStrings.REPORT_MODAL.REASON_PLACEHOLDER)}
            options={reportOptions}
            style={{ width: "100%" }}
          />

          {/* Description (use RN TextInput multiline instead of custom Input) */}
          <View style={styles.textAreaWrapper}>
            <Text style={styles.textAreaLabel}>
              {t(LocalizedStrings.REPORT_MODAL.DESCRIPTION_LABEL)}
            </Text>
            <TextInput
              value={description}
              onChangeText={(text) =>
                setValue("description", text, { shouldValidate: true })
              }
              placeholder={t(
                LocalizedStrings.REPORT_MODAL.DESCRIPTION_PLACEHOLDER,
              )}
              placeholderTextColor="#999"
              multiline
              style={styles.textArea}
              textAlignVertical="top"
            />
          </View>

          {/* Upload Photo */}
          <TouchableOpacity
            style={styles.uploadWrapper}
            onPress={pickAndUploadImage}
            disabled={uploading}
          >
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.uploadImage} />
            ) : (
              <Ionicons
                name="camera-outline"
                size={moderateScale(24)}
                color="#FA6600"
              />
            )}

            <Text style={styles.uploadText}>
              {uploading
                ? "Uploading..."
                : t(LocalizedStrings.REPORT_MODAL.UPLOAD_PHOTO)}
            </Text>
          </TouchableOpacity>

          {/* Send Report Button */}
          <Button
            title={t(LocalizedStrings.REPORT_MODAL.SEND_REPORT)}
            size="medium"
            onPress={handleSubmit(handleReportSubmit)}
            disabled={!isValid || isLoading || uploading}
            fontSize={moderateScale(14)}
            style={{ marginTop: verticalScale(16) }}
            loading={isLoading || uploading}
          />
        </View>
      </View>
    </Modal>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
    },

    modalContainer: {
      width: "90%",
      maxWidth: moderateScale(400),
      backgroundColor: "#FFF",
      borderRadius: moderateScale(12),
      padding: moderateScale(20),
      alignItems: "center",
      position: "relative",
    },

    closeButton: {
      position: "absolute",
      top: moderateScale(12),
      right: moderateScale(12),
      zIndex: 10,
    },

    textAreaWrapper: {
      width: "100%",
      marginBottom: verticalScale(12),
    },

    textAreaLabel: {
      fontSize: moderateScale(14),
      fontWeight: "500",
      color: "#1D2844",
      marginBottom: verticalScale(6),
    },

    textArea: {
      width: "100%",
      height: verticalScale(110),
      backgroundColor: "#F5F5F5", // ✅ FIX BG
      borderRadius: moderateScale(10),
      paddingHorizontal: moderateScale(12),
      paddingVertical: verticalScale(12),
      fontSize: moderateScale(14),
      color: "#1D2844",
    },

    uploadWrapper: {
      flexDirection: "row",
      alignItems: "center",
      gap: horizontalScale(10),
      borderRadius: moderateScale(10),
      padding: moderateScale(12),
      marginBottom: verticalScale(12),
      width: "100%",
      backgroundColor: "#F5F5F5", // ✅ FIX BG
    },

    uploadImage: {
      width: moderateScale(45),
      height: moderateScale(45),
      borderRadius: moderateScale(10),
    },

    uploadText: {
      fontSize: moderateScale(14),
      color: "#1D2844",
      fontWeight: "500",
    },
  });

export default ReportModal;
