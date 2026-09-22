import { ThemeText } from "@/components/primitives/ThemeText";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import Button from "./button";

type Props = {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
};

const EmptyState = ({
  title = "Nothing here",
  description,
  actionText,
  onAction,
  icon,
}: Props) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      {/* ICON */}
      {icon && <View style={styles.iconWrapper}>{icon}</View>}

      {/* TITLE */}
      {title && <ThemeText style={styles.title}>{title}</ThemeText>}

      {/* DESCRIPTION */}
      {description && (
        <ThemeText style={styles.description}>{description}</ThemeText>
      )}

      {/* ACTION BUTTON */}
      {actionText && onAction && (
        <Button
          title={actionText}
          onPress={onAction}
          size="small"
          style={styles.button}
        />
      )}
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: moderateScale(20),
      paddingVertical: verticalScale(30),
    },

    iconWrapper: {
      width: moderateScale(70),
      height: moderateScale(70),
      borderRadius: moderateScale(18),
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.colors.text.secondary,
      marginBottom: verticalScale(18),
    },

    title: {
      fontSize: moderateScale(18),
      fontWeight: "700",
      textAlign: "center",
      color: theme.colors.text.secondary,
      marginBottom: verticalScale(8),
    },

    description: {
      fontSize: moderateScale(13),
      fontWeight: "400",
      textAlign: "center",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(18),
      maxWidth: moderateScale(260),
    },

    button: {
      marginTop: verticalScale(20),
      minWidth: moderateScale(140),
    },
  });

export default EmptyState;
