import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import Button from "@/components/ui/button";
import CheckBox from "@/components/ui/check-box";
import DatePickerComponent from "@/components/ui/date-picker";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import React, { useMemo, useState } from "react";
import { Control } from "react-hook-form";
import { Modal, Pressable, StyleSheet, View } from "react-native";

type Slot = {
  label: string;
  backend: string;
};

type Props = {
  visible: boolean;
  control: Control<any>;
  slots: Slot[];
  selectedSlot: string | null;
  onSelectSlot: (val: string) => void;
  onClose: () => void;
  onConfirm: () => void;
};

type Step = "date" | "slot";

const ScheduleModal = ({
  visible,
  control,
  slots,
  selectedSlot,
  onSelectSlot,
  onClose,
  onConfirm,
}: Props) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [step, setStep] = useState<Step>("date");

  const handleClose = () => {
    setStep("date");
    onClose();
  };

  const handleNext = () => {
    setStep("slot");
  };

  const handleBack = () => {
    setStep("date");
  };

  const handleConfirm = () => {
    onConfirm();
    setStep("date");
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.overlay} onPress={handleClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          {/* Title */}
          <ThemeText style={styles.title}>
            {step === "date" ? "Select Date" : "Select Slot"}
          </ThemeText>

          {/* STEP 1: Date */}
          {step === "date" && (
            <View style={styles.calendarWrapper}>
              <DatePickerComponent
                control={control}
                name="scheduledDate"
                mode="date"
                minDate={new Date()}
                inline
              />

              <View style={styles.horizontalButtonWrapper}>
                <Button
                  title="Cancel"
                  onPress={handleClose}
                  size="small"
                  variant="secondary"
                  fontSize={moderateScale(14)}
                />
                <Button title="Continue" onPress={handleNext} />
              </View>
            </View>
          )}

          {/* STEP 2: Slot */}
          {step === "slot" && (
            <>
              <View style={styles.slotList}>
                {slots.map((slot) => {
                  const active = selectedSlot === slot.backend;

                  return (
                    <ThemeView key={slot.backend} style={styles.slotRow}>
                      <CheckBox
                        label={slot.label}
                        checked={active}
                        onChange={() => onSelectSlot(slot.backend)}
                        fullPressable
                        isSlot={true}
                      />
                    </ThemeView>
                  );
                })}
              </View>

              <View style={styles.horizontalButtonWrapper}>
                <Button
                  title="Back"
                  onPress={handleBack}
                  size="small"
                  variant="secondary"
                  fontSize={moderateScale(14)}
                />
                <Button
                  title="Confirm"
                  onPress={handleConfirm}
                  disabled={!selectedSlot}
                />
              </View>
            </>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: horizontalScale(16),
    },

    card: {
      width: "100%",
      maxWidth: moderateScale(400),
      backgroundColor: "#fff",
      borderRadius: moderateScale(16),
      padding: moderateScale(20),
    },

    title: {
      fontSize: moderateScale(18),
      fontWeight: "700",
      color: theme.colors.text.primary,
      textAlign: "center",
      marginBottom: verticalScale(14),
    },

    calendarWrapper: {
      marginTop: verticalScale(6),
    },

    slotList: {
      gap: verticalScale(12),
    },

    slotRow: {
      backgroundColor: "#F5F5F5",
      paddingVertical: verticalScale(8),
      paddingHorizontal: horizontalScale(10),
      borderRadius: moderateScale(10),
    },

    horizontalButtonWrapper: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: verticalScale(20),
    },
  });

export default ScheduleModal;
