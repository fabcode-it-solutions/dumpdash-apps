import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";

const mockLocation = {
  latitude: 37.7749,
  longitude: -122.4194,
};

const OnMyWayScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <ScreenLayout headerTitle="On My Way" showAuthHeader showFooter>
      <ThemeView padded style={styles.container}>
        {/* HEADING CARD */}
        <View style={styles.headingCard}>
          <View style={{ flex: 1 }}>
            <ThemeText style={styles.headingTitle}>Heading to Pickup</ThemeText>

            <View style={styles.addressRow}>
              <Ionicons
                name="location-outline"
                size={moderateScale(16)}
                color="#FA6600"
                style={{ marginRight: 6 }}
              />
              <ThemeText style={styles.addressText}>12 Park St.</ThemeText>
            </View>
          </View>

          <View style={styles.badge}>
            <ThemeText style={styles.badgeText}>6 mins</ThemeText>
          </View>
        </View>

        {/* MAP */}
        {Platform.OS !== "web" && (
          <View style={styles.mapContainer}>
            <MapView
              style={StyleSheet.absoluteFillObject}
              // style={styles.map}
              initialRegion={{
                latitude: mockLocation.latitude,
                longitude: mockLocation.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker coordinate={mockLocation} />
            </MapView>
          </View>
        )}

        {/* INFO CARDS */}
        <View style={styles.cardsRow}>
          <View style={styles.card}>
            <ThemeText style={styles.cardValue}>1.6 Km</ThemeText>
            <ThemeText style={styles.cardLabel}>Distance</ThemeText>
          </View>

          <View style={styles.card}>
            <ThemeText style={styles.cardValue}>6 mins</ThemeText>
            <ThemeText style={styles.cardLabel}>Arrival</ThemeText>
          </View>

          <View style={styles.card}>
            <ThemeText style={styles.cardValue}>$200.00</ThemeText>
            <ThemeText style={styles.cardLabel}>Fare</ThemeText>
          </View>
        </View>

        {/* PERSON DETAILS */}
        <View style={styles.personCard}>
          <View style={styles.personLeft}>
            {/* ✅ Dummy Image (Change URL later only) */}
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=8" }}
              style={styles.avatar}
            />

            <View>
              <ThemeText style={styles.personName}>John Doe</ThemeText>
              <ThemeText style={styles.personPhone}>+1 987 654 3210</ThemeText>
            </View>
          </View>

          <View style={styles.personActions}>
            <TouchableOpacity style={styles.iconWrapper}>
              <View style={styles.iconButton}>
                <Ionicons name="call-outline" size={18} color="#FA6600" />
              </View>
              <ThemeText style={styles.iconText}>Call</ThemeText>
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconWrapper}>
              <View style={styles.iconButton}>
                <Ionicons name="chatbubble-outline" size={18} color="#FA6600" />
              </View>
              <ThemeText style={styles.iconText}>Message</ThemeText>
            </TouchableOpacity>
          </View>
        </View>

        {/* BUTTON */}
        <Button
          title=" Arrival at Pickup"
          onPress={() => console.log("text")}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(20) }}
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
      paddingBottom: verticalScale(120),
      gap: verticalScale(5),
    },

    headingCard: {
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(14),
      padding: moderateScale(16),
      flexDirection: "row",
      alignItems: "center",
      marginBottom: verticalScale(18),
    },

    headingTitle: {
      fontSize: moderateScale(14),
      fontWeight: "600",
      color: theme.colors.text.primary,
      marginBottom: verticalScale(6),
    },

    addressRow: {
      flexDirection: "row",
      alignItems: "center",
    },

    addressText: {
      fontSize: moderateScale(13),
      color: theme.colors.text.primary,
    },

    badge: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.text.primary,
      paddingHorizontal: moderateScale(13),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(20),
    },

    badgeText: {
      fontSize: moderateScale(11),
      color: theme.colors.text.secondary,
      fontWeight: "500",
    },

    mapContainer: {
      width: "100%",
      height: moderateScale(200),
      borderRadius: moderateScale(12),
      overflow: "hidden",
      marginBottom: verticalScale(14),
      alignSelf: "center",
    },

    map: {
      flex: 1,
    },

    cardsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: verticalScale(20),
    },

    card: {
      flex: 1,
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(12),
      paddingVertical: verticalScale(18),
      alignItems: "center",
      marginHorizontal: moderateScale(4),
    },

    cardValue: {
      fontSize: moderateScale(16),
      fontWeight: "500",
      color: "#FA6600",
      marginBottom: verticalScale(4),
    },

    cardLabel: {
      fontSize: moderateScale(12),
      color: theme.colors.text.primary,
      fontWeight: "500",
    },

    personCard: {
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(14),
      padding: moderateScale(16),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: verticalScale(25),
    },

    personLeft: {
      flexDirection: "row",
      alignItems: "center",
    },

    /* ✅ Updated avatar style for image */
    avatar: {
      width: moderateScale(50),
      height: moderateScale(50),
      borderRadius: 100,
      marginRight: moderateScale(12),
    },

    personName: {
      fontSize: moderateScale(14),
      fontWeight: "600",
      color: theme.colors.text.primary,
    },

    personPhone: {
      fontSize: moderateScale(12),
      color: theme.colors.text.primary,
      marginTop: 2,
    },

    personActions: {
      flexDirection: "row",
      gap: horizontalScale(16),
    },

    iconWrapper: {
      alignItems: "center",
    },

    iconText: {
      fontSize: moderateScale(11),
      color: theme.colors.text.primary,
      fontWeight: "500",
    },

    iconButton: {
      width: moderateScale(36),
      height: moderateScale(36),
      borderRadius: 100,
      backgroundColor: "#FFF3E9",
      justifyContent: "center",
      alignItems: "center",
    },
  });

export default OnMyWayScreen;
