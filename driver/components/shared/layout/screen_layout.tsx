import { backroundImage } from "@/assets/images/backround";
import AuthHeader from "@/components/auth/AuthHeader";
import BackButton from "@/components/ui/back-button";
import Loader from "@/components/ui/loader";
import { Theme, useTheme } from "@/src/theme";
import { horizontalScale, verticalScale } from "@/src/utils/scale";
import { router } from "expo-router";
import React, { ReactNode, useMemo } from "react";
import {
  ImageBackground,
  ImageResizeMode,
  ImageSourcePropType,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AppFooter from "../AppFooter";

interface ScreenLayoutProps {
  children?: ReactNode;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  scrollEnabled?: boolean;
  backgroundImage?: ImageSourcePropType;
  backgroundImageResizeMode?: ImageResizeMode;
  backgroundColor?: string;
  showBackButton?: boolean;
  showLoader?: boolean;
  statusBarBg?: string;
  statusBarStyle?: "light" | "dark";
  showAuthHeader?: boolean;
  headerTitle?: string;
  showFooter?: boolean;
}

const ScreenLayout: React.FC<ScreenLayoutProps> = ({
  children,
  style,
  contentContainerStyle,
  scrollEnabled = true,
  backgroundImage = backroundImage.backround,
  backgroundImageResizeMode = "cover",
  backgroundColor,
  showBackButton = true,
  showLoader = false,
  statusBarBg = "#E8670D",
  statusBarStyle = "light",
  showAuthHeader = false,
  headerTitle = "",
  showFooter = false,
}) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const canGoBack = router.canGoBack();

  return (
    <View style={styles.safeArea} edges={["top"]}>
      {/* <StatusBar
        style={statusBarStyle}
        backgroundColor={statusBarBg}
        translucent={false}
      /> */}

      <View style={[styles.container, style]}>
        {/* Absolute Background */}
        {backgroundImage ? (
          <ImageBackground
            source={backgroundImage}
            resizeMode={backgroundImageResizeMode}
            style={styles.absoluteBackground}
          />
        ) : (
          <View
            style={[
              styles.absoluteBackground,
              {
                backgroundColor:
                  backgroundColor ?? theme.colors.background.default,
              },
            ]}
          />
        )}

        {/* Header */}
        {showAuthHeader && (
          <AuthHeader
            title={headerTitle}
            showBack={showBackButton && canGoBack}
          />
        )}

        {!showAuthHeader && showBackButton && (
          <BackButton onPress={router.back} style={styles.backButton} />
        )}

        {/* Scroll Content */}
        <KeyboardAwareScrollView
          contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid
          extraScrollHeight={20}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          scrollEnabled={scrollEnabled}
        >
          {children}
        </KeyboardAwareScrollView>
      </View>

      {/* Footer */}
      {/* {showFooter && isAuthenticated && !isGuest && <AppFooter />} */}
      {showFooter && <AppFooter />}

      {/* Loader */}
      {showLoader && <Loader />}
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background.default,
    },
    container: {
      flex: 1,
    },
    absoluteBackground: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
    },
    scrollContent: {
      flexGrow: 1,
      paddingBottom: verticalScale(20),
    },
    backButton: {
      position: "absolute",
      top: verticalScale(12),
      left: horizontalScale(10),
      zIndex: 10,
    },
  });

export default ScreenLayout;
