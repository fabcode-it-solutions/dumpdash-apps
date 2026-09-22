import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Pressable, StyleSheet, Text, View, ViewStyle } from "react-native";
import ThemeView from "../primitives/ThemeView";
import { IconPosition } from "./input";

interface CheckBoxProps {
  label?: string;
  description?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  position?: IconPosition;
  size?: number;
  containerStyle?: ViewStyle;
  checkedColor?: string;
  uncheckedColor?: string;
  checkIconColor?: string;
  customCheckedIcon?: React.ReactNode;
  customUncheckedIcon?: React.ReactNode;
  fullPressable?: boolean;
  checkboxStyle?: ViewStyle;

  // ✅ Special case for Slot UI
  isSlot?: boolean;
}

const CheckBox = ({
  label,
  description,
  checked = false,
  onChange,
  disabled = false,
  isSlot = false,
  position = "left",
  size = moderateScale(20),
  containerStyle,
  checkedColor,
  uncheckedColor,
  checkIconColor,
  customCheckedIcon,
  customUncheckedIcon,
  fullPressable = true,
  checkboxStyle,
}: CheckBoxProps) => {
  const theme = useTheme();
  const styles = makeStyles(theme, size);

  const toggle = () => {
    if (!disabled) {
      onChange?.(!checked);
    }
  };

  // ✅ SLOT UI BOX STYLE
  if (isSlot) {
    return (
      <Pressable
        onPress={toggle}
        disabled={disabled}
        style={[
          styles.slotBox,
          checked && styles.slotBoxActive,
          disabled && styles.disabled,
          containerStyle,
        ]}
      >
        <Text style={[styles.slotLabel, checked && styles.slotLabelActive]}>
          {label}
        </Text>

        {checked && (
          <Ionicons
            name="checkmark"
            size={moderateScale(18)}
            color={checkIconColor ?? "#FFFFFF"}
          />
        )}
      </Pressable>
    );
  }

  // ✅ Default checkbox UI (normal)
  const Box = (
    <View
      style={[
        styles.box,
        {
          backgroundColor: checked
            ? (checkedColor ?? theme.colors.primary.main)
            : "transparent",
          borderColor: checked
            ? (checkedColor ?? theme.colors.primary.main)
            : (uncheckedColor ?? theme.colors.border),
        },
        checkboxStyle,
      ]}
    >
      {checked &&
        (customCheckedIcon ?? (
          <Ionicons
            name="checkmark"
            size={size * 0.75}
            color={checkIconColor ?? "#FFFFFF"}
          />
        ))}
      {!checked && customUncheckedIcon}
    </View>
  );

  return (
    <Pressable
      onPress={fullPressable ? toggle : undefined}
      disabled={disabled}
      style={({ pressed }) => [
        styles.container,
        pressed && fullPressable && styles.pressed,
        containerStyle,
        disabled && styles.disabled,
      ]}
    >
      <ThemeView row style={{ gap: horizontalScale(12) }}>
        {position === "left" && Box}

        {(label || description) && (
          <View style={styles.textContainer}>
            {label && <Text style={styles.label}>{label}</Text>}
            {description && (
              <Text style={styles.description}>{description}</Text>
            )}
          </View>
        )}

        {position === "right" && Box}
      </ThemeView>
    </Pressable>
  );
};

const makeStyles = (theme: Theme, size: number) =>
  StyleSheet.create({
    container: {
      paddingVertical: verticalScale(8),
    },

    box: {
      aspectRatio: 1,
      height: size,
      borderRadius: moderateScale(4),
      borderWidth: 2,
      justifyContent: "center",
      alignItems: "center",
    },

    textContainer: {
      flex: 1,
      gap: verticalScale(2),
    },

    label: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
    },

    description: {
      fontSize: moderateScale(13),
      color: theme.colors.text.secondary,
    },

    pressed: {
      opacity: 0.85,
    },

    disabled: {
      opacity: 0.5,
    },

    // ✅ SLOT BOX UI (GREY STYLE)
    slotBox: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",

      paddingVertical: verticalScale(14),
      paddingHorizontal: horizontalScale(14),

      borderRadius: moderateScale(12),

      backgroundColor: "#F2F2F2", // ✅ grey bg
      borderWidth: 1,
      borderColor: "#D9D9D9",
    },

    slotBoxActive: {
      backgroundColor: "#FA6600", // ✅ orange active
      borderWidth: 0,
    },

    slotLabel: {
      fontSize: moderateScale(16),
      fontWeight: "500",
      color: "#4B4B4B", // ✅ dark grey text
    },

    slotLabelActive: {
      color: "#FFFFFF",
      fontWeight: "600",
    },
  });

export default CheckBox;
