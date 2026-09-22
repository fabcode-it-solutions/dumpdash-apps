import ThemeView from "@/components/primitives/ThemeView";
import { StyleSheet } from "react-native";
import Skeleton from "../Skeleton";

const StatusSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {/* Stepper */}
      {[1, 2, 3, 4].map((_, i) => (
        <ThemeView key={i} style={styles.row}>
          <Skeleton height={24} width={24} borderRadius={12} />
          <Skeleton height={16} width="60%" />
        </ThemeView>
      ))}

      {/* Title */}
      <Skeleton height={20} width="70%" marginBottom={8} />

      {/* Subtitle */}
      <Skeleton height={16} width="90%" />

      {/* Map placeholder */}
      <Skeleton height={180} borderRadius={12} marginBottom={16} />
    </ThemeView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
});

export default StatusSkeleton;
