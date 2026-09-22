import { authIcons } from "@/assets/images/auth";
import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import OTPInput from "@/components/ui/otp_input";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import {
  VerifyOtpFormValues,
  verifyOtpSchema,
} from "@/services/schema/AuthSchema";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useAuthStore } from "@/stores/authStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, TouchableOpacity } from "react-native";

const VerifyOtpScreen = () => {
  const RESEND_OTP_TIME = 30;
  const { email } = useLocalSearchParams();

  const { t } = useTranslation();
  const theme = useTheme();
  const [timer, setTimer] = useState(RESEND_OTP_TIME);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  const { verifyOtp, forgotPassword, isLoading } = useAuthStore();

  const {
    control,
    handleSubmit,
    watch,
    reset, // ✅ add this
    formState: { isValid },
  } = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(verifyOtpSchema),
    mode: "onChange",
    defaultValues: { otp: "" },
  });

  const otpValue = watch("otp");

  const styles = useMemo(() => createStyles(theme), [theme]);

  useEffect(() => {
    if (timer <= 0) {
      setIsResendDisabled(false);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const onSubmit = async (data: VerifyOtpFormValues) => {
    try {
      const resetToken = await verifyOtp(email as string, data.otp);
      showToast("success", "OTP verified successfully");

      reset(); // ✅ reset only on success

      router.replace({
        pathname: ROUTES.AUTH.RESET_PASSWORD,
        params: {
          email: email as string,
          resetToken,
        },
      });
    } catch (error: any) {
      showToast("error", error?.message || "Invalid OTP");
    }
  };

  const handleResendOtp = useCallback(async () => {
    try {
      const responseMsg = await forgotPassword(email as string);

      if (responseMsg) showToast("success", responseMsg);

      setTimer(RESEND_OTP_TIME);
      setIsResendDisabled(true);
    } catch (error: any) {
      showToast("error", error.message);
    }
  }, [email]);

  return (
    <ScreenLayout showAuthHeader headerTitle="" showFooter={false}>
      <ThemeView padded style={styles.contentContainer}>
        {/* Icon */}
        <ThemeView style={styles.iconWrapper}>
          <Image
            source={authIcons.resetPasswordOTP}
            resizeMode="contain"
            style={styles.authIcon}
          />
        </ThemeView>

        {/* Title */}
        <ThemeText style={styles.title}>
          {t(LocalizedStrings.FORGOT_PASSWORD.RESET_PASSWORD)}
        </ThemeText>

        {/* Subtitle */}
        <ThemeText style={styles.subtitle}>
          {t(LocalizedStrings.VERIFY_OTP.CODE_SENT, { email })}
        </ThemeText>

        {/* OTP */}
        <ThemeView style={styles.otpWrapper}>
          <OTPInput control={control} name="otp" length={4} />
        </ThemeView>

        {/* Button */}
        <Button
          title={t(LocalizedStrings.EXTRAS.CONTINUE)}
          onPress={handleSubmit(onSubmit)}
          loading={isLoading}
          disabled={isLoading || !isValid || otpValue?.length !== 4}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(8) }}
        />

        {/* Resend */}
        <ThemeView centered>
          <ThemeText style={styles.mutedText}>
            {t(LocalizedStrings.VERIFY_OTP.NOT_RECEIVED)}
          </ThemeText>

          {!isResendDisabled ? (
            <TouchableOpacity onPress={handleResendOtp}>
              <ThemeText style={styles.resendText}>
                {t(LocalizedStrings.VERIFY_OTP.RESEND)}
              </ThemeText>
            </TouchableOpacity>
          ) : (
            <ThemeText style={styles.timerText}>
              {`Resend in ${timer}s`}
            </ThemeText>
          )}
        </ThemeView>

        {/* Back to login */}
        <TouchableOpacity onPress={() => router.replace(ROUTES.AUTH.LOGIN)}>
          <ThemeText style={styles.backText}>
            {t(LocalizedStrings.EXTRAS.BACK_TO_LOGIN)}
          </ThemeText>
        </TouchableOpacity>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      gap: verticalScale(12),
      paddingTop: verticalScale(40),
      alignItems: "center",
    },

    iconWrapper: {
      alignItems: "center",
      justifyContent: "center",
    },

    authIcon: {
      width: moderateScale(80),
      height: moderateScale(80),
    },

    title: {
      fontSize: moderateScale(22),
      marginTop: verticalScale(8),
      fontWeight: "600",
      color: theme.colors.text.secondary,
    },

    subtitle: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
    },

    otpWrapper: {
      marginTop: verticalScale(6),
    },

    mutedText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
    },

    resendText: {
      fontSize: moderateScale(16),
      marginTop: verticalScale(8),
      color: theme.colors.text.secondary,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.text.secondary,
      paddingBottom: verticalScale(2),
    },

    timerText: {
      fontSize: moderateScale(16),
      marginTop: verticalScale(8),
      color: theme.colors.text.secondary,
    },

    backText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
    },
  });

export default VerifyOtpScreen;
