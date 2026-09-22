import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import {
  ResetPasswordFormValues,
  resetPasswordSchema,
} from "@/services/schema/AuthSchema";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useAuthStore } from "@/stores/authStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

const ResetPasswordScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  const { email, resetToken } = useLocalSearchParams<{
    email?: string;
    resetToken?: string;
  }>();

  const { resetPassword, isLoading } = useAuthStore();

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
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const styles = useMemo(() => createStyles(theme), [theme]);

  const onSubmit = async (data: ResetPasswordFormValues) => {
    try {
      if (!resetToken) {
        showToast(
          "error",
          t(LocalizedStrings.RESET_PASSWORD.ERROR_RESET_TOKEN_MISSING),
        );
        return;
      }

      const msg = await resetPassword(resetToken, data.password);

      showToast("success", msg);
      router.replace(ROUTES.AUTH.LOGIN);
    } catch (error: any) {
      showToast("error", error.message);
    }
  };

  return (
    <ScreenLayout
      showAuthHeader
      headerTitle={t(LocalizedStrings.RESET_PASSWORD.TITLE)}
      showFooter={false}
    >
      <ThemeView padded style={styles.contentContainer}>
        {/* FORM */}
        <ThemeView style={styles.form}>
          <Input
            control={control}
            name="password"
            secureTextEntry
            placeholder={t(LocalizedStrings.PLACEHOLDER.PASSWORD)}
          />

          <Input
            control={control}
            name="confirmPassword"
            secureTextEntry
            placeholder={t(LocalizedStrings.PLACEHOLDER.CONFIRM_PASSWORD)}
          />

          <ThemeText style={styles.rulesTitle}>
            {t(LocalizedStrings.RESET_PASSWORD.PASSWORD_RULES_TITLE)}
          </ThemeText>

          {/* Password Rules */}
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

          {/* Button */}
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

export default ResetPasswordScreen;
