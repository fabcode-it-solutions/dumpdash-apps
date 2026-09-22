import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { showToast } from "@/components/ui/Toast";
import { changePasswordSchema } from "@/services/schema/profileSchema";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useProfileStore } from "@/stores/profileStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { z } from "zod";

type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

const ChangePasswordScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  const { changePassword, isLoading } = useProfileStore();

  const passwordRules = [
    LocalizedStrings.RESET_PASSWORD.RULE_1,
    LocalizedStrings.RESET_PASSWORD.RULE_2,
    LocalizedStrings.RESET_PASSWORD.RULE_3,
    LocalizedStrings.RESET_PASSWORD.RULE_4,
  ];

  const {
    control,
    handleSubmit,
    formState: { isValid },
    reset,
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
    },
  });

  const styles = useMemo(() => createStyles(theme), [theme]);

  const onSubmit = async (data: ChangePasswordFormValues) => {
    try {
      const msg = await changePassword(data.currentPassword, data.newPassword);

      showToast("success", msg);

      reset();
      router.back();
    } catch (error: any) {
      showToast("error", error.message);
    }
  };

  return (
    <ScreenLayout
      showAuthHeader
      headerTitle={"Change Password"}
      showFooter={false}
    >
      <ThemeView padded style={styles.contentContainer}>
        <ThemeView style={styles.form}>
          <Input
            control={control}
            name="currentPassword"
            secureTextEntry
            placeholder={"Current Password"}
          />

          <Input
            control={control}
            name="newPassword"
            secureTextEntry
            placeholder={"New Password"}
          />

          <ThemeText style={styles.rulesTitle}>
            {t(LocalizedStrings.RESET_PASSWORD.PASSWORD_RULES_TITLE)}
          </ThemeText>

          <ThemeView style={styles.rulesBox}>
            {passwordRules.map((rule, index) => (
              <View key={index} style={styles.ruleRow}>
                <View style={styles.tickCircle}>
                  <Ionicons name="checkmark" size={14} color="#fff" />
                </View>

                <ThemeText style={styles.ruleText}>{t(rule)}</ThemeText>
              </View>
            ))}
          </ThemeView>

          <Button
            title={t(LocalizedStrings.EXTRAS.CONTINUE)}
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={isLoading || !isValid}
            size="large"
            fullWidth
            fontSize={moderateScale(16)}
            style={{ marginTop: verticalScale(12) }}
          />
        </ThemeView>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      paddingTop: moderateScale(40),
    },

    form: {
      gap: verticalScale(16),
      marginTop: verticalScale(18),
    },

    rulesBox: {
      gap: verticalScale(8),
      backgroundColor: theme.colors.text.secondary,
      paddingVertical: verticalScale(12),
      paddingHorizontal: moderateScale(12),
      borderRadius: moderateScale(12),
    },

    rulesTitle: {
      marginTop: verticalScale(20),
      fontSize: moderateScale(20),
      fontWeight: "500",
      color: theme.colors.text.secondary,
    },

    ruleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: moderateScale(10),
    },

    tickCircle: {
      width: moderateScale(20),
      height: moderateScale(20),
      borderRadius: moderateScale(50),
      backgroundColor: "#0DA200",
      justifyContent: "center",
      alignItems: "center",
    },

    ruleText: {
      fontSize: moderateScale(12),
      color: theme.colors.text.primary,
    },
  });

export default ChangePasswordScreen;
