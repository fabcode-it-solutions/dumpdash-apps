export type ColorScheme = "light" | "dark";

export interface ColorPalette {
  // Brand colors
  primary: {
    main: string;
    light: string;
    dark: string;
    contrast: string;
  };
  secondary: {
    main: string;
    light: string;
    dark: string;
    contrast: string;
  };
  // Feedback colors
  success: {
    main: string;
    light: string;
    dark: string;
    contrast: string;
  };
  info: {
    main: string;
    light: string;
    dark: string;
    contrast: string;
  };
  warning: {
    main: string;
    light: string;
    dark: string;
    contrast: string;
  };
  error: {
    main: string;
    light: string;
    dark: string;
    contrast: string;
  };
  // Neutral colors
  gray: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  };
  // Text colors
  text: {
    primary: string;
    secondary: string;
    secondary2: string;
    disabled: string;
    hint: string;
    dark: string;
    subtle: string;
  };
  // Background colors
  background: {
    default: string;
    paper: string;
    elevated: string;
  };
  tab: {
    background: string;
    text: {
      primary: string;
      secondary: string;
    };
  };
  auth: {
    header: string;
    headerText: string;
    headerIconBg: string;
    headerIcon: string;
  };
  // Special colors
  favorite: string;
  divider: string;
  backdrop: string;
  white: string;
  black: string;
  transparent: string;
  // New semantic colors
  inputBackground: string;
  inputPlaceHolder: string;
  icon: string;
  activityIndicator: string;
  border: string;
}

// Define base colors - shared between themes
const baseColors = {
  // primary: {
  //   main: "#008555",
  //   light: "#E8DFFF",
  //   dark: "#016961",
  //   contrast: "#ffffff",
  // },
  primary: {
    main: "#FA6600", // Figma orange
    light: "#FF8A33", // lighter for pressed / hover later
    dark: "#D95500", // darker for active state
    contrast: "#FFFFFF",
  },

  secondary: {
    main: "#f34f4f",
    light: "rgba(243, 79, 79, 0.2)",
    dark: "#c43c3c",
    contrast: "#ffffff",
  },
  success: {
    main: "#21C800",
    light: "rgba(181, 228, 139, 0.2)",
    dark: "#91c665",
    contrast: "#000000",
  },
  info: {
    main: "#4f86f4",
    light: "rgba(79, 134, 244, 0.2)",
    dark: "#3a63b8",
    contrast: "#ffffff",
  },
  warning: {
    main: "#f5a524",
    light: "rgba(245, 165, 36, 0.2)",
    dark: "#c4831c",
    contrast: "#000000",
  },
  error: {
    main: "#ef3e55",
    light: "rgba(239, 62, 85, 0.2)",
    dark: "#c32c41",
    contrast: "#ffffff",
  },
  favorite: "#FCE37D",
  white: "#ffffff",
  black: "#000000",
  transparent: "transparent",
};

// Light theme color palette
export const lightColors: ColorPalette = {
  ...baseColors,
  gray: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },
  text: {
    primary: "#1D2844",
    secondary: "#FFFFFF",
    secondary2: "#020303",
    disabled: "#9E9E9E",
    hint: "#6C757D",
    dark: "#000000",
    subtle: "#6C757D",
  },
  background: {
    default: "#fff",
    paper: "#ffffff",
    elevated: "#ffffff",
  },
  tab: {
    background: "#000",
    text: {
      primary: "#fff",
      secondary: "#FFFFFF80",
    },
  },
  auth: {
    header: "#E8670D",
    headerText: "#FFFFFF",
    headerIconBg: "#FFFFFF",
    headerIcon: "#E8670D",
  },

  divider: "#E0E0E0",
  backdrop: "rgba(0, 0, 0, 0.5)",
  inputBackground: "#F5F5F5",
  inputPlaceHolder: "#1D2844",
  icon: "#1C1F21",
  activityIndicator: "#6B7280",
  border: "#ffff",
};

// Dark theme color palette
export const darkColors: ColorPalette = {
  ...baseColors,
  gray: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },
  text: {
    primary: "#1D2844",
    secondary: "#FFFFFF",
    secondary2: "#020303",
    disabled: "#9E9E9E",
    hint: "#6C757D",
    dark: "#000000",
    subtle: "#6C757D",
  },
  background: {
    default: "#fff",
    paper: "#ffffff",
    elevated: "#ffffff",
  },
  tab: {
    background: "#000",
    text: {
      primary: "#fff",
      secondary: "#FFFFFF80",
    },
  },
  auth: {
    header: "#E8670D",
    headerText: "#FFFFFF",
    headerIconBg: "#FFFFFF",
    headerIcon: "#E8670D",
  },

  divider: "#E0E0E0",
  backdrop: "rgba(0, 0, 0, 0.5)",
  inputBackground: "#F5F5F5",
  inputPlaceHolder: "#1D2844",
  icon: "#1C1F21",
  activityIndicator: "#6B7280",
  border: "#ffff",
};

const tintColorLight = "#ef3e55";
const tintColorDark = "#fff";

export { tintColorDark, tintColorLight };
