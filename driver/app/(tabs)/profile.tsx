import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import ProfileSkeleton from "@/components/ui/skeletons/ProfileSkeleton";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useProfileStore } from "@/stores/profileStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

const ProfileScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const profileData = useProfileStore((state) => state.profileData);
  const isLoading = useProfileStore((state) => state.isLoading);

  const loggedInUser = profileData?.user;

  let fullName =
    loggedInUser.fullName ||
    `${loggedInUser?.firstName} ${loggedInUser?.lastName}`;

  const onEditProfile = () => {
    router.push(ROUTES.APP.EDIT_PROFILE);
  };

  if (isLoading) {
    return (
      <ScreenLayout
        headerTitle="Profile"
        showBackButton={false}
        showAuthHeader
        showFooter
        showLoader={false}
      >
        <ProfileSkeleton />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.PROFILE.TITLE)}
      showAuthHeader
      showFooter={false}
      showLoader={false}
      showBackButton={true}
    >
      <ThemeView padded style={styles.contentContainer}>
        {/* Profile Image */}
        <View style={styles.imageWrapper}>
          <Image
            source={{
              uri:
                loggedInUser?.profileAvatarUrl ||
                "https://picsum.photos/200/300",
            }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        {/* Name */}
        <ThemeText style={styles.nameText}>{fullName || "N/A"}</ThemeText>

        {/* License Plate */}
        <ThemeText style={styles.subInfoText}>
          License Plate: {loggedInUser?.licensePlate || "XYZ 1234"}
        </ThemeText>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={16} color="#FA6600" />
          <ThemeText style={styles.ratingText}>
            {loggedInUser?.rating || "4.9"}
          </ThemeText>
        </View>

        {/* Edit Profile Button */}
        <Button
          title={t(LocalizedStrings.PROFILE.EDIT_PROFILE)}
          onPress={onEditProfile}
          size="medium"
          fontSize={moderateScale(16)}
          style={{
            marginTop: verticalScale(10),
            marginBottom: verticalScale(20),
          }}
        />

        {/* OPTIONS LIST */}
        <View style={styles.listWrapper}>
          {/* My Documents */}
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => router.push(ROUTES.APP.MY_DOCUMENTS)}
            activeOpacity={0.7}
          >
            <View style={styles.leftRow}>
              <Ionicons
                name="document-text-outline"
                size={20}
                color="#FA6600"
              />
              <ThemeText style={styles.listText}>My Documents</ThemeText>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#1D2844" />
          </TouchableOpacity>

          {/* Payment History */}
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => router.push(ROUTES.APP.PAYMENT_HISTORY)}
            activeOpacity={0.7}
          >
            <View style={styles.leftRow}>
              <Ionicons name="card-outline" size={20} color="#FA6600" />
              <ThemeText style={styles.listText}>Payment History</ThemeText>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#1D2844" />
          </TouchableOpacity>

          {/* Report */}
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => router.push(ROUTES.APP.SUPPORT_HELP)}
            activeOpacity={0.7}
          >
            <View style={styles.leftRow}>
              <Ionicons name="alert-circle-outline" size={20} color="#FA6600" />
              <ThemeText style={styles.listText}>Report</ThemeText>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#1D2844" />
          </TouchableOpacity>
        </View>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      alignItems: "center",
      marginTop: verticalScale(16),
    },

    imageWrapper: {
      width: moderateScale(100),
      height: moderateScale(100),
      borderRadius: moderateScale(100),
      backgroundColor: "#D3D3D3",
      overflow: "hidden",
      justifyContent: "center",
      alignItems: "center",
    },

    image: {
      width: "100%",
      height: "100%",
    },

    nameText: {
      fontSize: moderateScale(18),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      marginTop: verticalScale(12),
      textAlign: "center",
    },

    subInfoText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      marginTop: verticalScale(4),
    },

    ratingRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: verticalScale(6),
      marginBottom: verticalScale(10),
    },

    ratingText: {
      fontSize: moderateScale(14),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      marginLeft: moderateScale(6),
    },

    listWrapper: {
      width: "100%",
      gap: verticalScale(12),
    },

    listItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(10),
      paddingVertical: verticalScale(16),
      paddingHorizontal: moderateScale(14),
      width: "100%",
    },

    leftRow: {
      flexDirection: "row",
      alignItems: "center",
    },

    listText: {
      fontSize: moderateScale(16),
      fontWeight: "500",
      color: "#1D2844",
      marginLeft: moderateScale(10),
    },
  });

export default ProfileScreen;
