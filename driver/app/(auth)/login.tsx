import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { LoginFormValues, loginSchema } from "@/services/schema/AuthSchema";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useAuthStore } from "@/stores/authStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { StyleSheet, TouchableOpacity } from "react-native";

const LoginScreen = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  const {
    control,
    handleSubmit,
    formState: { isValid },
    reset,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      role: "driver",
    },
  });

  const { login, isLoading } = useAuthStore();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await login(data);

      showToast("success", "Login successful");

      reset(); // after toast, after success

      router.replace("/");
    } catch (error: any) {
      showToast("error", "Login failed", error.message);
    }
  };

  return (
    <ScreenLayout
      showAuthHeader
      headerTitle={t(LocalizedStrings.AUTH_HEADER.LOGIN_TITLE)}
      showFooter={false}
      showBackButton={false}
      showLoader={isLoading}
    >
      <ThemeView padded style={styles.contentContainer}>
        {/* FORM */}
        <ThemeView style={styles.form}>
          <Input
            control={control}
            name="email"
            placeholder={t(LocalizedStrings.PLACEHOLDER.EMAIL)}
            keyboardType="email-address"
            sanitizeText={(text) => text.replace(/\s/g, "").toLowerCase()}
            accessibilityLabel="Email address"
            accessibilityHint="Enter your email to sign in"
          />

          <Input
            control={control}
            name="password"
            placeholder={t(LocalizedStrings.PLACEHOLDER.PASSWORD)}
            secureTextEntry
          />

          <Button
            title={t(LocalizedStrings.LOGIN.TITLE)}
            onPress={handleSubmit(onSubmit)}
            // loading={isLoading}
            disabled={isLoading || !isValid}
            size="large"
            fullWidth
            fontSize={moderateScale(16)}
            style={{ marginTop: verticalScale(12) }}
          />

          {/* Forgot password */}
          <TouchableOpacity
            onPress={() => router.navigate(ROUTES.AUTH.FORGOT_PASSWORD)}
            activeOpacity={0.7}
            style={{ alignSelf: "center", marginTop: verticalScale(6) }}
          >
            <ThemeText
              style={{
                fontSize: moderateScale(16),
                color: theme.colors.text.secondary,
              }}
            >
              {t(LocalizedStrings.LOGIN.FORGOT_PASSWORD)}
            </ThemeText>
          </TouchableOpacity>

          {/* OR */}
          <ThemeView centered>
            <ThemeText>{t(LocalizedStrings.EXTRAS.OR)}</ThemeText>
          </ThemeView>

          <Button
            title={t(LocalizedStrings.SIGN_UP.TITLE)}
            onPress={() => router.push(ROUTES.AUTH.DRIVER_APP_SCREEN)}
            size="large"
            variant="outline"
            fullWidth
            fontSize={moderateScale(16)}
          />
        </ThemeView>

        {/* FOOTER */}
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
      gap: verticalScale(14),
    },

    footer: {
      alignItems: "center",
    },

    orText: {
      fontSize: moderateScale(16),
    },

    footerMuted: {
      color: theme.colors.text.secondary,
      fontSize: moderateScale(16),
      textAlign: "center",
    },

    footerLink: {
      color: theme.colors.text.secondary,
      fontSize: moderateScale(16),
    },
  });

export default LoginScreen;
