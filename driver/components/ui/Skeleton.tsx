import ThemeView from "@/components/primitives/ThemeView";
import { StyleSheet } from "react-native";

type SkeletonProps = {
  height?: number;
  width?: string | number;
  borderRadius?: number;
  marginBottom?: number;
};

const Skeleton = ({
  height = 16,
  width = "100%",
  borderRadius = 8,
  marginBottom = 12,
}: SkeletonProps) => {
  return (
    <ThemeView
      style={[
        styles.skeleton,
        {
          height,
          width,
          borderRadius,
          marginBottom,
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: "#E1E1E1", // 👈 visible grey
  },
});

export default Skeleton;
