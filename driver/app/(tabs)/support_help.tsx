import { ThemeText } from "@/components/primitives/ThemeText";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

// ---------------- SUPPORT & HELP SCREEN ----------------
const SupportHelpScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  // ---------------- SUPPORT ITEMS ----------------
  const supportItems = [
    {
      id: "1",
      label: t(LocalizedStrings.SUPPORT.ITEMS.FAQS),
      icon: "help-circle-outline",
    },
    {
      id: "2",
      label: t(LocalizedStrings.SUPPORT.ITEMS.LIVE_CHAT),
      icon: "chatbubble-ellipses-outline",
    },
    {
      id: "3",
      label: t(LocalizedStrings.SUPPORT.ITEMS.CALL_SUPPORT),
      icon: "call-outline",
    },
    {
      id: "4",
      label: t(LocalizedStrings.SUPPORT.ITEMS.SUBMIT_TICKET),
      icon: "document-text-outline",
    },
  ];

  const styles = useMemo(() => createStyles(theme), [theme]);

  const handlePress = (item: (typeof supportItems)[0]) => {
    if (item.label === t(LocalizedStrings.SUPPORT.ITEMS.FAQS)) {
      return;
    }
    if (item.label === t(LocalizedStrings.SUPPORT.ITEMS.LIVE_CHAT)) {
      return;
    }
    if (item.label === t(LocalizedStrings.SUPPORT.ITEMS.CALL_SUPPORT)) {
      return;
    }
    if (item.label === t(LocalizedStrings.SUPPORT.ITEMS.SUBMIT_TICKET)) {
      router.push(ROUTES.APP.SUPPORT_TICKET);
    }
    console.log("Pressed:", item.label);
  };

  const renderItem = ({ item }: { item: (typeof supportItems)[0] }) => {
    return (
      <TouchableOpacity activeOpacity={0.6} onPress={() => handlePress(item)}>
        <View style={styles.itemRow}>
          <Ionicons
            name={item.icon as any}
            size={20}
            color="#FA6600"
            style={{ marginRight: moderateScale(12) }}
          />

          <ThemeText style={styles.itemText}>{item.label}</ThemeText>

          <Ionicons name="chevron-forward" size={18} color="#1D2844" />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.SUPPORT.TITLE)}
      showAuthHeader
      showLoader={false}
      showFooter={false}
      scrollEnabled={false}
    >
      <FlatList
        data={supportItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </ScreenLayout>
  );
};

// ---------------- STYLES ----------------
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    listContainer: {
      paddingTop: moderateScale(40),
    },

    itemRow: {
      width: moderateScale(380),
      height: verticalScale(60),
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(10),
      paddingHorizontal: horizontalScale(14),
      marginBottom: verticalScale(12),
      alignSelf: "center",
    },

    itemText: {
      flex: 1,
      color: "#1D2844",
      fontFamily: "Poppins",
      fontSize: moderateScale(12),
      fontStyle: "normal",
      fontWeight: "500",
      lineHeight: undefined,
    },

    footer: {
      position: "absolute",
      bottom: 0,
      width: "100%",
    },
  });

export default SupportHelpScreen;
