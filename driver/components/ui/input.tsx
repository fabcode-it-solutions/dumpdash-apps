import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useMemo, useRef, useState } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

export type IconPosition = "left" | "right";

interface InputProps<T extends FieldValues> extends TextInputProps {
  control: Control<T>;
  name: Path<T>;
  rules?: RegisterOptions<T>;
  label?: string;
  multiline?: boolean;
  required?: boolean;
  icon?: React.ReactNode;
  iconPosition?: IconPosition;
  labelIcon?: React.ReactNode;
  labelIconPosition?: IconPosition;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  placeholder?: string;
  placeholderColor?: string;
  showShadow?: boolean;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";

  sanitizeText?: (text: string) => string;

  accessibilityLabel?: string;
  accessibilityHint?: string;
}

const Input = <T extends FieldValues>({
  control,
  name,
  rules,
  label,
  multiline = false,
  labelIcon,
  labelIconPosition = "left",
  required,
  icon,
  iconPosition = "left",
  secureTextEntry,
  containerStyle,
  placeholder,
  placeholderColor,
  inputStyle,
  showShadow = false,
  editable = true,
  autoCapitalize = "none",
  sanitizeText,
  accessibilityLabel,
  accessibilityHint,
  ...props
}: InputProps<T>) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const inputRef = useRef<TextInput>(null);
  const [showPassword, setShowPassword] = useState(false);

  const finalAccessibilityLabel =
    accessibilityLabel ?? label ?? placeholder ?? "Input field";

  const finalAccessibilityHint =
    accessibilityHint ??
    (secureTextEntry
      ? "Double tap to enter password"
      : "Double tap to enter text");

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => (
        <View style={[styles.container, containerStyle]}>
          {/* LABEL */}
          {/* {label && (
            <View style={styles.row}>
              {labelIcon && labelIconPosition === "left" && (
                <View style={styles.center}>{labelIcon}</View>
              )}

              <Text style={styles.label}>
                {t(label)}
                {required && <Text style={styles.required}> *</Text>}
              </Text>

              {labelIcon && labelIconPosition === "right" && (
                <View style={styles.center}>{labelIcon}</View>
              )}
            </View>
          )} */}

          {/* INPUT CONTAINER */}
          <View
            style={[
              styles.row,
              { justifyContent: "space-between" },
              styles.inputContainer,
              multiline && styles.multilineContainer,
              fieldState.error && styles.errorBorder,
              !editable && styles.disabled,
            ]}
          >
            <View
              style={[styles.row, showShadow && theme.shadows[2], { flex: 1 }]}
              onTouchStart={() => inputRef.current?.focus()}
            >
              {/* ✅ LOCK ICON FOR PASSWORD FIELD */}
              {secureTextEntry && (
                <View style={styles.center}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color="#FA6600"
                  />
                </View>
              )}

              {/* NORMAL ICON LEFT */}
              {!secureTextEntry && icon && iconPosition === "left" && (
                <View style={styles.center}>{icon}</View>
              )}

              <TextInput
                ref={inputRef}
                value={field.value}
                onChangeText={(text) => {
                  const cleaned = sanitizeText ? sanitizeText(text) : text;
                  field.onChange(cleaned);
                }}
                onBlur={field.onBlur}
                editable={editable}
                multiline={multiline}
                secureTextEntry={secureTextEntry && !showPassword}
                style={[
                  styles.input,
                  multiline && styles.inputMultilineText, // ✅ multiline text white
                  inputStyle,
                  multiline && styles.multiline,
                ]}
                placeholder={t(
                  placeholder ?? LocalizedStrings.PLACEHOLDER.TEXT,
                )}
                placeholderTextColor={
                  multiline
                    ? theme.colors.text.secondary // ✅ multiline placeholder white
                    : (placeholderColor ?? theme.colors.inputPlaceHolder)
                }
                autoCapitalize={autoCapitalize}
                accessibilityLabel={finalAccessibilityLabel}
                accessibilityHint={finalAccessibilityHint}
                accessibilityState={{ disabled: !editable }}
                accessible={true}
                {...props}
              />
            </View>

            {/* PASSWORD EYE ICON */}
            {secureTextEntry ? (
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                hitSlop={8}
                style={styles.center}
                accessibilityRole="button"
                accessibilityLabel={
                  showPassword ? "Hide password" : "Show password"
                }
                accessibilityHint="Double tap to toggle password visibility"
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color={
                    multiline
                      ? theme.colors.text.secondary
                      : theme.colors.text.primary
                  } // ✅ eye icon white in multiline
                />
              </TouchableOpacity>
            ) : (
              icon &&
              iconPosition === "right" && (
                <View style={styles.center}>{icon}</View>
              )
            )}
          </View>

          {/* ERROR MESSAGE */}
          {fieldState.error?.message && (
            <Text style={styles.errorText}>{t(fieldState.error.message)}</Text>
          )}
        </View>
      )}
    />
  );
};

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      gap: verticalScale(8),
    },

    label: {
      color: theme.colors.text.primary,
      fontSize: moderateScale(14),
      fontWeight: "500",
    },

    required: {
      color: theme.colors.error.main,
    },

    inputContainer: {
      borderWidth: 0,
      borderColor: theme.colors.border,
      borderRadius: moderateScale(12),
      paddingHorizontal: horizontalScale(16),
      backgroundColor: theme.colors.inputBackground ?? theme.colors.white,
      minHeight: verticalScale(56),
    },

    // ✅ ONLY FOR MULTILINE
    multilineContainer: {
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: theme.colors.text.secondary,
    },

    input: {
      fontWeight: "400",
      fontSize: moderateScale(16),
      color: theme.colors.text.primary,
      paddingVertical: verticalScale(0),
      flex: 1,
    },

    // ✅ multiline text should be white
    inputMultilineText: {
      color: theme.colors.text.secondary,
    },

    center: {
      justifyContent: "center",
      alignItems: "center",
    },

    errorBorder: {
      borderColor: theme.colors.error.main,
    },

    errorText: {
      fontSize: moderateScale(12),
      color: theme.colors.error.main,
    },

    disabled: {
      opacity: 0.6,
    },

    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: horizontalScale(5),
    },

    multiline: {
      height: verticalScale(100),
      maxWidth: "100%",
      paddingVertical: verticalScale(12),
      textAlignVertical: "top",
    },
  });

export default Input;
