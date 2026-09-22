import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Image, Platform, StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

const mockData = {
  pickup: "123 Oak Street, Springfield, IL",
  dropoff: "456 Maple Avenue, Springfield, IL",
  overview: {
    serviceType: "Car Transport",
    vehicle: "2019 Honda Accord",
    price: "$150.00",
    distance: "12 miles",
    duration: "35 minutes",
  },
  driver: {
    name: "Mike Johnson",
    rating: "4.9",
    plate: "XYZ 1234",
    phone: "(555) 123-9876",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  summary: {
    pickupTime: "2:15 PM",
    dropoffTime: "2:50 PM",
    status: "Delivered",
  },
  deliveryPhotos: [
    "https://images.unsplash.com/photo-1542362567-b07e54358753",
    "https://images.unsplash.com/photo-1542362567-b07e54358753",
  ],
  driverLocation: {
    latitude: 37.7749,
    longitude: -122.4194,
  },
};

const CompletedScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.ONBOARDING.COMPLETED.TITLE)}
      showAuthHeader
      showLoader={false}
      showFooter={false}
    >
      <View style={styles.container}>
        <View style={{ height: verticalScale(20) }} />

        {/* MAP */}
        {Platform.OS !== "web" && (
          <View pointerEvents="none">
            <MapView
              style={styles.map}
              scrollEnabled={false}
              zoomEnabled={false}
              rotateEnabled={false}
              pitchEnabled={false}
              initialRegion={{
                latitude: mockData.driverLocation.latitude,
                longitude: mockData.driverLocation.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker coordinate={mockData.driverLocation} />
            </MapView>
          </View>
        )}

        {/* PICKUP & DROPOFF */}
        <ThemeView style={styles.locationBox}>
          <View style={styles.locationRow}>
            <Ionicons
              name="location"
              size={moderateScale(16)}
              color="#FA6600"
              style={{ marginTop: 2 }}
            />
            <ThemeText style={styles.locationText}>
              <ThemeText style={styles.locationLabel}>
                {t(LocalizedStrings.ONBOARDING.COMPLETED.PICKUP_LABEL)}
              </ThemeText>{" "}
              {mockData.pickup}
            </ThemeText>
          </View>

          <View style={styles.locationRow}>
            <Ionicons
              name="flag-outline"
              size={moderateScale(16)}
              color="#FA6600"
              style={{ marginTop: 2 }}
            />
            <ThemeText style={styles.locationText}>
              <ThemeText style={styles.locationLabel}>
                {t(LocalizedStrings.ONBOARDING.COMPLETED.DROPOFF_LABEL)}
              </ThemeText>{" "}
              {mockData.dropoff}
            </ThemeText>
          </View>
        </ThemeView>

        {/* OVERVIEW */}
        <ThemeText style={styles.sectionTitle}>
          {t(LocalizedStrings.ONBOARDING.COMPLETED.OVERVIEW_TITLE)}
        </ThemeText>

        <ThemeView style={styles.card}>
          <View style={styles.bulletRow}>
            <ThemeText style={styles.bulletDot}>•</ThemeText>
            <ThemeText style={styles.cardText}>
              {t(LocalizedStrings.ONBOARDING.COMPLETED.SERVICE_TYPE)}{" "}
              {mockData.overview.serviceType}
            </ThemeText>
          </View>

          <View style={styles.bulletRow}>
            <ThemeText style={styles.bulletDot}>•</ThemeText>
            <ThemeText style={styles.cardText}>
              {t(LocalizedStrings.ONBOARDING.COMPLETED.VEHICLE)}{" "}
              {mockData.overview.vehicle}
            </ThemeText>
          </View>

          <View style={styles.bulletRow}>
            <ThemeText style={styles.bulletDot}>•</ThemeText>
            <ThemeText style={styles.cardText}>
              {t(LocalizedStrings.ONBOARDING.COMPLETED.PRICE)}{" "}
              {mockData.overview.price}
            </ThemeText>
          </View>

          <View style={styles.bulletRow}>
            <ThemeText style={styles.bulletDot}>•</ThemeText>
            <ThemeText style={styles.cardText}>
              {t(LocalizedStrings.ONBOARDING.COMPLETED.DISTANCE)}{" "}
              {mockData.overview.distance}
            </ThemeText>
          </View>

          <View style={styles.bulletRow}>
            <ThemeText style={styles.bulletDot}>•</ThemeText>
            <ThemeText style={styles.cardText}>
              {t(LocalizedStrings.ONBOARDING.COMPLETED.JOB_DURATION)}{" "}
              {mockData.overview.duration}
            </ThemeText>
          </View>
        </ThemeView>

        {/* DRIVER INFO */}
        <ThemeText style={styles.sectionTitle}>
          {t(LocalizedStrings.ONBOARDING.COMPLETED.DRIVER_INFO_TITLE)}
        </ThemeText>

        <ThemeView style={styles.driverCard}>
          <Image
            source={{ uri: mockData.driver.image }}
            style={styles.driverImg}
          />

          <View style={styles.driverInfo}>
            <ThemeText style={styles.cardText}>
              {t(LocalizedStrings.ONBOARDING.COMPLETED.DRIVER_NAME)}{" "}
              {mockData.driver.name}
            </ThemeText>

            <ThemeText style={styles.cardText}>
              {t(LocalizedStrings.ONBOARDING.COMPLETED.DRIVER_RATE)} ⭐{" "}
              {mockData.driver.rating}
            </ThemeText>

            <ThemeText style={styles.cardText}>
              {t(LocalizedStrings.ONBOARDING.COMPLETED.LICENSE_PLATE)}{" "}
              {mockData.driver.plate}
            </ThemeText>

            <ThemeText style={styles.cardText}>
              {t(LocalizedStrings.ONBOARDING.COMPLETED.PHONE)}{" "}
              {mockData.driver.phone}
            </ThemeText>
          </View>
        </ThemeView>

        {/* DELIVERY PHOTOS */}
        <ThemeText style={styles.sectionTitle}>
          {t(LocalizedStrings.ONBOARDING.COMPLETED.DELIVERY_PHOTOS_TITLE)}
        </ThemeText>

        <ThemeView style={styles.card}>
          <View style={styles.photoRow}>
            {mockData.deliveryPhotos.map((img, index) => (
              <Image key={index} source={{ uri: img }} style={styles.photo} />
            ))}
          </View>
        </ThemeView>

        {/* JOB SUMMARY */}
        <ThemeText style={styles.sectionTitle}>
          {t(LocalizedStrings.ONBOARDING.COMPLETED.JOB_SUMMARY_TITLE)}
        </ThemeText>

        <ThemeView style={styles.card}>
          <ThemeText style={styles.cardText}>
            {t(LocalizedStrings.ONBOARDING.COMPLETED.PICKUP_TIME)}{" "}
            {mockData.summary.pickupTime}
          </ThemeText>

          <ThemeText style={styles.cardText}>
            {t(LocalizedStrings.ONBOARDING.COMPLETED.DROPOFF_TIME)}{" "}
            {mockData.summary.dropoffTime}
          </ThemeText>

          <ThemeText style={styles.cardText}>
            {t(LocalizedStrings.ONBOARDING.COMPLETED.STATUS)}{" "}
            {mockData.summary.status}
          </ThemeText>
        </ThemeView>

        {/* BUTTON */}
        <Button
          title={t(
            LocalizedStrings.ONBOARDING.COMPLETED.RATE_EXPERIENCE_BUTTON,
          )}
          onPress={() => console.log("Rate your experience")}
          size="large"
          fullWidth
          fontSize={moderateScale(16)}
          style={{ marginTop: verticalScale(15) }}
        />
      </View>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: moderateScale(16),
      paddingBottom: verticalScale(30),
    },

    map: {
      width: moderateScale(380),
      height: moderateScale(180),
      borderRadius: moderateScale(10),
      overflow: "hidden",
      alignSelf: "center",
      marginBottom: verticalScale(14),
    },

    locationBox: {
      width: moderateScale(380),
      alignSelf: "center",
      marginBottom: verticalScale(16),
    },

    locationRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: moderateScale(8),
      marginBottom: verticalScale(10),
    },

    locationText: {
      color: "#1D2844",
      fontFamily: "Poppins",
      fontSize: moderateScale(12),
      flex: 1,
    },

    locationLabel: {
      fontWeight: "500",
      fontSize: moderateScale(12),
      color: "#1D2844",
    },

    card: {
      width: moderateScale(380),
      alignSelf: "center",
      borderRadius: moderateScale(10),
      backgroundColor: "#F5F5F5",
      padding: moderateScale(10),
      marginBottom: verticalScale(16),
    },

    sectionTitle: {
      marginTop: verticalScale(5),
      fontSize: moderateScale(20),
      fontWeight: "600",
      color: "#1D2844",
      marginBottom: verticalScale(10),
    },

    cardText: {
      color: "#1D2844",
      fontFamily: "Poppins",
      fontSize: moderateScale(12),
      fontWeight: "500",
      marginBottom: verticalScale(6),
    },

    bulletRow: {
      flexDirection: "row",
      alignItems: "flex-start",
    },

    bulletDot: {
      fontSize: moderateScale(14),
      fontWeight: "700",
      color: "#1D2844",
      marginRight: moderateScale(6),
      marginTop: -1,
    },

    driverCard: {
      width: moderateScale(380),
      height: moderateScale(138),
      alignSelf: "center",
      borderRadius: moderateScale(10),
      backgroundColor: "#F5F5F5",
      flexDirection: "row",
      overflow: "hidden",
      marginBottom: verticalScale(16),
    },

    driverImg: {
      width: moderateScale(110),
      height: "100%",
      resizeMode: "cover",
    },

    driverInfo: {
      flex: 1,
      padding: moderateScale(12),
      justifyContent: "center",
    },

    photoRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: verticalScale(6),
    },

    photo: {
      width: moderateScale(170),
      height: moderateScale(90),
      borderRadius: moderateScale(10),
      resizeMode: "cover",
    },
  });

export default CompletedScreen;
