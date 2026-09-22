import ThemeView from "@/components/primitives/ThemeView";
import Button from "@/components/ui/button";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import React from "react";
import { Modal, StyleSheet, Text, View, ViewStyle } from "react-native";

interface ConfirmationModalProps {
  visible: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
  containerStyle?: ViewStyle;
  isLoading?: boolean;
}

const ConfirmationModal = ({
  visible,
  title,
  description,
  onConfirm,
  onCancel,
  containerStyle,
  isLoading = false,
}: ConfirmationModalProps) => {
  const theme = useTheme();
  const styles = makeStyles(theme);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => {
        if (!isLoading) onCancel();
      }}
    >
      <View style={styles.overlay}>
        <View style={[styles.modalContainer, containerStyle]}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>

          <ThemeView
            row
            style={{ marginTop: verticalScale(20), gap: moderateScale(12) }}
          >
            <Button
              title="No"
              onPress={onCancel}
              size="small"
              fontSize={moderateScale(14)}
              variant="secondary"
              disabled={isLoading}
            />

            <Button
              title="Yes"
              onPress={onConfirm}
              size="small"
              fontSize={moderateScale(14)}
              loading={isLoading} // ✅ SHOW LOADER
              disabled={isLoading} // ✅ PREVENT DOUBLE CLICK
            />
          </ThemeView>
        </View>
      </View>
    </Modal>
  );
};

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: moderateScale(16),
    },
    modalContainer: {
      width: "100%",
      backgroundColor: "#FFF",
      borderRadius: moderateScale(10),
      padding: moderateScale(20),
      alignItems: "center",
    },
    title: {
      fontSize: moderateScale(20),
      fontWeight: "600",
      color: "#1D2844",
      textAlign: "center",
      marginBottom: verticalScale(12),
    },
    description: {
      fontSize: moderateScale(12),
      fontWeight: "400",
      color: "#1D2844",
      textAlign: "center",
    },
  });

export default ConfirmationModal;
