import { authIcons } from "@/assets/images/auth";
import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import {
  ForgotPasswordFormValues,
  forgotPasswordSchema,
} from "@/services/schema/AuthSchema";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useAuthStore } from "@/stores/authStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, TouchableOpacity } from "react-native";

const ForgotPasswordScreen = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { forgotPassword, isLoading } = useAuthStore();

  const { control, handleSubmit } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
    },
  });

  const styles = useMemo(() => createStyles(theme), [theme]);

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    try {
      const responseMsg = await forgotPassword(data.email);
      if (responseMsg) showToast("success", responseMsg);

      router.push({
        pathname: ROUTES.AUTH.VERIFY_OTP,
        params: { email: data.email },
      });
    } catch (error: any) {
      showToast("error", error.message);
    }
  };

  return (
    <ScreenLayout showAuthHeader headerTitle="" showFooter={false}>
      {/* Header */}
      <ThemeView padded style={styles.contentContainer}>
        {/* 🔑 Reset Icon */}
        <ThemeView style={styles.iconWrapper}>
          <Image
            source={authIcons.resetPasswordKey}
            resizeMode="contain"
            style={styles.authIcon}
          />
        </ThemeView>

        {/* Form */}
        <ThemeView style={styles.form}>
          <Input
            control={control}
            name="email"
            label={t(LocalizedStrings.FORM.EMAIL)}
            placeholder={t(LocalizedStrings.PLACEHOLDER.EMAIL)}
            keyboardType="email-address"
          />

          <Button
            title={t(LocalizedStrings.FORGOT_PASSWORD.RESET_PASSWORD)}
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            size="large"
            fullWidth
            fontSize={moderateScale(16)}
            style={{ marginTop: verticalScale(12) }}
          />
        </ThemeView>

        {/* Back to Login */}
        <ThemeView row centered style={{ marginTop: verticalScale(10) }}>
          <TouchableOpacity
            onPress={() => router.replace(ROUTES.AUTH.LOGIN)}
            activeOpacity={0.7}
          >
            <ThemeText style={styles.backText}>
              {t(LocalizedStrings.EXTRAS.BACK_TO_LOGIN)}
            </ThemeText>
          </TouchableOpacity>
        </ThemeView>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      gap: verticalScale(12),
      paddingTop: moderateScale(40),
    },

    iconWrapper: {
      alignItems: "center",
      justifyContent: "center",
      marginBottom: verticalScale(4),
    },

    authIcon: {
      width: moderateScale(80),
      height: moderateScale(80),
    },

    form: {
      gap: verticalScale(10),
    },

    backText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
    },

    continueText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
    },
  });

export default ForgotPasswordScreen;
