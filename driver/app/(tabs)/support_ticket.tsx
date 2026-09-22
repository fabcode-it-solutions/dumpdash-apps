import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { showToast } from "@/components/ui/Toast";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useProfileStore } from "@/stores/profileStore";
import { router } from "expo-router";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { StyleSheet } from "react-native";

interface FormValues {
  issue: string;
}

const SupportTicketScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { createSupportTicket, isLoading } = useProfileStore();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { control, handleSubmit, reset, watch } = useForm<FormValues>({
    defaultValues: { issue: "" },
  });

  const issueValue = watch("issue");
  const isDisabled = !issueValue?.trim();

  const onSubmit = async (data: FormValues) => {
    const message = data.issue.trim();

    if (!message) {
      showToast("error", "Please enter your issue");
      return;
    }

    try {
      const msg = await createSupportTicket(message);

      showToast("success", msg);

      reset();
      router.back();
    } catch (error: any) {
      showToast("error", error?.message || "Failed to submit ticket");
    }
  };

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.ONBOARDING.SUPPORT_TICKET.HEADER)}
      showAuthHeader
      showFooter={true}
      showLoader={false}
    >
      <ThemeView padded style={styles.container}>
        <ThemeText style={styles.title}>
          {t(LocalizedStrings.ONBOARDING.SUPPORT_TICKET.TITLE)}
        </ThemeText>

        <ThemeText style={styles.subtitle}>
          {t(LocalizedStrings.ONBOARDING.SUPPORT_TICKET.SUBTITLE, {
            defaultValue:
              "Thanks for letting us know — we’re very sorry about that. Can you briefly tell us what went wrong? Someone from our team will follow up to make it right.",
          })}
        </ThemeText>

        {/* Input TextArea */}
        <Input
          control={control}
          name="issue"
          placeholder={t(
            LocalizedStrings.ONBOARDING.SUPPORT_TICKET.PLACEHOLDER,
            {
              defaultValue: "Enter text",
            },
          )}
          multiline
          containerStyle={{ marginBottom: verticalScale(20) }}
        />

        {/* Submit Button */}
        <Button
          title={t(LocalizedStrings.ONBOARDING.SUPPORT_TICKET.BUTTON_SUBMIT, {
            defaultValue: "Submit",
          })}
          onPress={handleSubmit(onSubmit)}
          size="large"
          fullWidth
          fontSize={moderateScale(16)}
          disabled={isDisabled || isLoading}
          loading={isLoading}
        />
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(40),
    },
    title: {
      fontSize: moderateScale(24),
      lineHeight: moderateScale(32),
      fontWeight: "500",
      textAlign: "center",
      marginBottom: verticalScale(12),
      color: theme.colors.text.secondary,
    },
    subtitle: {
      fontSize: moderateScale(16),
      textAlign: "center",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(23),
      marginBottom: verticalScale(20),
      paddingHorizontal: moderateScale(20),
    },
  });

export default SupportTicketScreen;
