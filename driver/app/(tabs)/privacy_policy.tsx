import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

const PrivacyPolicyScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation(); // <- i18n hook
  const styles = useMemo(() => createStyles(theme), [theme]);

  const policyItems = [
    {
      id: "1",
      title: t(LocalizedStrings.PRIVACY_POLICY.ITEMS.INFORMATION_COLLECT),
    },
    {
      id: "2",
      title: t(LocalizedStrings.PRIVACY_POLICY.ITEMS.HOW_USE_INFORMATION),
    },
    { id: "3", title: t(LocalizedStrings.PRIVACY_POLICY.ITEMS.DATA_SHARING) },
    { id: "4", title: t(LocalizedStrings.PRIVACY_POLICY.ITEMS.DATA_SECURITY) },
    { id: "5", title: t(LocalizedStrings.PRIVACY_POLICY.ITEMS.USER_RIGHTS) },
  ];

  const handleItemPress = (title: string) => {
    console.log("Pressed:", title);
  };

  const renderItem = ({ item }: { item: (typeof policyItems)[0] }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => handleItemPress(item.title)}
      >
        <ThemeView style={styles.itemRow}>
          <ThemeText style={styles.itemText}>{item.title}</ThemeText>
          <Ionicons name="chevron-forward" size={18} color="#1D2844" />
        </ThemeView>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.PRIVACY_POLICY.TITLE)}
      showAuthHeader
      showLoader={false}
      showFooter={false}
    >
      <FlatList
        data={policyItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <View>
            {/* ICON */}
            <View style={styles.iconBox}>
              <Ionicons
                name="shield-checkmark-outline"
                size={moderateScale(38)}
                color="#FA6600"
              />
            </View>

            {/* TITLE */}
            <ThemeText style={styles.titleText}>
              {t(LocalizedStrings.PRIVACY_POLICY.EFFECTIVE_DATE)}
            </ThemeText>

            {/* SUB TEXT BOX */}
            <ThemeView style={styles.descriptionBox}>
              <ThemeText style={styles.subText}>
                {t(LocalizedStrings.PRIVACY_POLICY.DESCRIPTION)}
              </ThemeText>
            </ThemeView>
          </View>
        }
        ListFooterComponent={
          <View style={{ marginTop: verticalScale(20) }}>
            <Button
              title={t(LocalizedStrings.PRIVACY_POLICY.AGREE)}
              onPress={() => console.log("Agreed")}
              size="large"
              fullWidth
              fontSize={moderateScale(16)}
            />
            <View style={{ height: verticalScale(40) }} />
          </View>
        }
      />
    </ScreenLayout>
  );
};

// Styles remain unchanged
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    listContainer: {
      paddingTop: verticalScale(40),
      paddingHorizontal: moderateScale(16),
    },
    iconBox: {
      width: moderateScale(80),
      height: moderateScale(80),
      borderRadius: moderateScale(10),
      borderWidth: 2,
      borderColor: "#FA6600",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "center",
      marginBottom: verticalScale(20),
      backgroundColor: theme.colors.text.secondary,
    },
    titleText: {
      color: theme.colors.text.secondary,
      fontFamily: "Poppins",
      fontSize: moderateScale(20),
      fontWeight: "600",
      textAlign: "center",
      marginBottom: verticalScale(12),
    },
    descriptionBox: {
      width: moderateScale(380),
      alignSelf: "center",
      borderRadius: moderateScale(10),
      backgroundColor: "#F5F5F5",
      padding: moderateScale(12),
      marginBottom: verticalScale(14),
    },
    subText: {
      color: "#1D2844",
      fontFamily: "Poppins",
      fontSize: moderateScale(12),
      fontWeight: "400",
    },
    itemRow: {
      width: moderateScale(380),
      height: moderateScale(60),
      alignSelf: "center",
      borderRadius: moderateScale(10),
      backgroundColor: "#F5F5F5",
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: moderateScale(14),
      justifyContent: "space-between",
      marginBottom: verticalScale(12),
    },
    itemText: {
      color: "#1D2844",
      fontFamily: "Poppins",
      fontSize: moderateScale(12),
      fontWeight: "500",
      flex: 1,
    },
  });

export default PrivacyPolicyScreen;
