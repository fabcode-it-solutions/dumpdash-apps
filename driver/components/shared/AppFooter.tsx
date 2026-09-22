import { footerIcons } from "@/assets/images/footer";
import { ROUTES } from "@/constants/routes";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useNotificationStore } from "@/stores/notificationStore";
import { router, usePathname } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ACTIVE_COLOR = "#FF6A00";
const INACTIVE_COLOR = "#FFFFFF";

const AppFooter = () => {
  const pathname = usePathname();

  const { unreadCount, fetchUnreadCount } = useNotificationStore();

  useEffect(() => {
    fetchUnreadCount();
  }, []);

  /**
   * Normalize route to handle (tabs)/ etc.
   */
  const normalizeRoute = (route: string) => {
    const normalized =
      route
        .replace(/\(.*?\)/g, "")
        .replace(/\/+/g, "/")
        .replace(/\/$/, "") || "/";
    return normalized;
  };

  const isActive = (route: string) => {
    const current = normalizeRoute(pathname);
    const target = normalizeRoute(route);
    const active = current === target;

    return active;
  };

  /**
   * Safe navigation prevents re-render on same tab
   */
  const safeNavigate = (route: string) => {
    const current = normalizeRoute(pathname);
    const target = normalizeRoute(route);

    console.log("➡️ Navigating:", "Current:", current, "Target:", target);

    if (current === target) {
      console.log("🚫 Already on this route, navigation prevented");
      return;
    }

    router.replace({
      pathname: route,
      params: { from: "footer" },
    });
  };

  const renderItem = (icon: any, label: string, route: string) => {
    const active = isActive(route);

    return (
      <TouchableOpacity
        style={styles.iconWrapper}
        onPress={() => safeNavigate(route)}
        activeOpacity={0.7}
      >
        <Image
          source={icon}
          style={[
            styles.icon,
            { tintColor: active ? ACTIVE_COLOR : INACTIVE_COLOR },
          ]}
        />
        <Text
          style={[
            styles.label,
            { color: active ? ACTIVE_COLOR : INACTIVE_COLOR },
          ]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {renderItem(footerIcons.store, "Store", ROUTES.APP.LAST_BOOKINGS)}
        {renderItem(footerIcons.suitcase, "Jobs", ROUTES.APP.HOME)}
        {renderItem(footerIcons.box, "Orders", ROUTES.APP.JOB_REVIEW)}

        <View style={{ width: moderateScale(60) }} />

        {/* ✅ REPLACED DOCS WITH NOTIFICATIONS */}
        <TouchableOpacity
          style={styles.iconWrapper}
          onPress={() => safeNavigate(ROUTES.APP.NOTIFICATIONS)}
          activeOpacity={0.7}
        >
          <View>
            <Image
              source={footerIcons.bell}
              style={[
                styles.icon,
                {
                  tintColor: isActive(ROUTES.APP.NOTIFICATIONS)
                    ? ACTIVE_COLOR
                    : INACTIVE_COLOR,
                },
              ]}
            />

            {unreadCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {unreadCount > 99 ? "99+" : unreadCount}
                </Text>
              </View>
            )}
          </View>

          <Text
            style={[
              styles.label,
              {
                color: isActive(ROUTES.APP.NOTIFICATIONS)
                  ? ACTIVE_COLOR
                  : INACTIVE_COLOR,
              },
            ]}
          >
            Alerts
          </Text>
        </TouchableOpacity>

        {renderItem(
          footerIcons.tracking,
          "Tracking",
          ROUTES.APP.DRIVER_PERFORMANCE,
        )}
        {renderItem(footerIcons.prescription, "Rx", ROUTES.APP.DRIVER_STATUS)}
      </View>

      {/* CENTER SETTINGS BUTTON */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => safeNavigate(ROUTES.APP.SETTINGS)}
        style={styles.plusButton}
      >
        <Image
          source={footerIcons.setting}
          style={{ width: 24, height: 24, tintColor: "#FFFFFF" }}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: verticalScale(85),
    alignItems: "center",
  },

  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: verticalScale(70),
    backgroundColor: "#1D2844",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderTopLeftRadius: moderateScale(22),
    borderTopRightRadius: moderateScale(22),
    paddingHorizontal: moderateScale(18),
  },

  iconWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    width: moderateScale(24),
    height: moderateScale(24),
    resizeMode: "contain",
    marginBottom: 4,
  },

  label: {
    fontSize: 10,
    fontWeight: "500",
  },

  plusButton: {
    position: "absolute",
    top: 25,
    left: "50%",
    transform: [{ translateX: -moderateScale(25) }],
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(25),
    backgroundColor: "#FF6A00",
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },

  /* ✅ BADGE STYLES ADDED */
  badge: {
    position: "absolute",
    top: -4,
    right: -8,
    backgroundColor: "red",
    borderRadius: 10,
    paddingHorizontal: 5,
    minWidth: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#fff",
    fontSize: 8,
    fontWeight: "bold",
  },
});

export default AppFooter;
