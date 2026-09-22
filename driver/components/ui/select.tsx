import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";
import {
  FlatList,
  LayoutRectangle,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from "react-native";

export interface SelectOption<T = string> {
  label: string;
  value: T;
}

interface SelectProps<TFieldValues extends FieldValues, TValue = string> {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  rules?: RegisterOptions<TFieldValues>;
  label?: string;
  placeholder?: string;
  options: SelectOption<TValue>[];
  required?: boolean;
  selectMultiple?: boolean;
  disabled?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  style?: ViewStyle;
  inputStyle?: ViewStyle;
  dropdownStyle?: ViewStyle;
  optionStyle?: ViewStyle;
  searchInputStyle?: TextStyle;
  labelStyle?: TextStyle;
  textStyle?: TextStyle;
  placeholderStyle?: TextStyle;
  errorStyle?: TextStyle;
  optionTextStyle?: TextStyle;
}

export const Select = <TFieldValues extends FieldValues, TValue = string>({
  control,
  name,
  label,
  placeholder = "Select option",
  options,
  rules,
  selectMultiple = false,
  disabled = false,
  searchable = true,
  searchPlaceholder = "Search...",
  style,
  inputStyle,
  dropdownStyle,
  optionStyle,
  searchInputStyle,
  labelStyle,
  textStyle,
  placeholderStyle,
  errorStyle,
  optionTextStyle,
}: SelectProps<TFieldValues, TValue>) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [dropdownLayout, setDropdownLayout] = useState<LayoutRectangle | null>(
    null,
  );
  const buttonRef = useRef<TouchableOpacityProps>(null);

  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const filteredOptions = useMemo(() => {
    if (!search) return options;
    return options.filter((o) =>
      o.label.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, options]);

  const isSelected = (value: any, selected: any) => {
    if (selectMultiple) {
      return Array.isArray(selected) && selected.includes(value);
    }
    return value === selected;
  };

  const handleOpen = useCallback(() => {
    if (disabled) return;

    (buttonRef.current as any)?.measure(
      (
        _x: number,
        _y: number,
        width: number,
        height: number,
        pageX: number,
        pageY: number,
      ) => {
        setDropdownLayout({ x: pageX, y: pageY, width, height });
        setOpen(true);
      },
    );
  }, [disabled]);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View style={[styles.container, style]}>
          {/* {label && <Text style={[styles.label, labelStyle]}>{label}</Text>} */}

          {/* Input */}
          <Pressable
            style={[styles.input, inputStyle, disabled && styles.disabled]}
            onPress={handleOpen}
            ref={buttonRef}
          >
            <View style={styles.inputRow}>
              <Text
                numberOfLines={1}
                style={
                  value
                    ? [styles.text, textStyle]
                    : [styles.placeholder, placeholderStyle]
                }
              >
                {value
                  ? selectMultiple
                    ? options
                        .filter((o) => value.includes(o.value))
                        .map((o) => o.label)
                        .join(", ")
                    : options.find((o) => o.value === value)?.label
                  : placeholder}
              </Text>

              {/* ✅ Proper right side icon */}
              <Ionicons
                name={open ? "chevron-up" : "chevron-down"}
                size={moderateScale(16)}
                color={theme.colors.text.primary}
              />
            </View>
          </Pressable>

          {/* Dropdown */}
          {dropdownLayout && (
            <Modal
              visible={open}
              transparent
              animationType="fade"
              onRequestClose={handleClose}
            >
              <Pressable
                style={StyleSheet.absoluteFill}
                onPress={handleClose}
              />

              <View
                style={[
                  styles.dropdown,
                  dropdownStyle,
                  {
                    top: dropdownLayout?.y + dropdownLayout.height + 6,
                    left: dropdownLayout.x,
                    width: dropdownLayout.width,
                  },
                ]}
              >
                {searchable && (
                  <TextInput
                    value={search}
                    onChangeText={setSearch}
                    placeholder={searchPlaceholder}
                    placeholderTextColor={theme.colors.inputPlaceHolder}
                    style={[styles.searchInput, searchInputStyle]}
                  />
                )}

                <FlatList
                  keyboardShouldPersistTaps="handled"
                  data={filteredOptions}
                  keyExtractor={(_, i) => i.toString()}
                  renderItem={({ item }) => {
                    const selected = isSelected(item.value, value);

                    return (
                      <Pressable
                        style={[
                          styles.row,
                          optionStyle,
                          selected && styles.selectedOption,
                        ]}
                        onPress={() => {
                          if (selectMultiple) {
                            const newValue = selected
                              ? value.filter((v: any) => v !== item.value)
                              : [...(value || []), item.value];
                            onChange(newValue);
                          } else {
                            onChange(item.value);
                            handleClose();
                          }
                        }}
                      >
                        {/* Label */}
                        <Text
                          style={[
                            styles.optionText,
                            optionTextStyle,
                            selected && styles.selectedText,
                          ]}
                        >
                          {item.label}
                        </Text>

                        {/* ✅ Checkmark right side */}
                        {selected && (
                          <Ionicons
                            name="checkmark"
                            size={moderateScale(18)}
                            color="#FA6600"
                          />
                        )}
                      </Pressable>
                    );
                  }}
                  ListEmptyComponent={
                    <Text style={styles.emptyText}>No results found</Text>
                  }
                />
              </View>
            </Modal>
          )}

          {/* Error */}
          {error && (
            <Text style={[styles.error, errorStyle]}>
              {error.message || "This field is required"}
            </Text>
          )}
        </View>
      )}
    />
  );
};

export default Select;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      gap: verticalScale(6),
    },

    label: {
      fontWeight: "500",
      color: theme.colors.text.secondary,
    },

    input: {
      borderWidth: 1,
      borderColor: theme.colors.border,
      padding: moderateScale(20),
      borderRadius: moderateScale(10),
      backgroundColor: theme.colors.background.default,
    },

    inputRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: horizontalScale(10),
    },

    disabled: {
      opacity: 0.5,
    },

    placeholder: {
      color: theme.colors.inputPlaceHolder,
      fontSize: moderateScale(14),
      flex: 1,
    },

    text: {
      color: theme.colors.text.primary,
      fontSize: moderateScale(14),
      flex: 1,
      fontWeight: "500",
    },

    dropdown: {
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: moderateScale(12),
      backgroundColor: theme.colors.text.secondary,
      maxHeight: verticalScale(260),
      position: "absolute",

      // ✅ Professional shadow
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
      elevation: 6,

      overflow: "hidden",
    },

    searchInput: {
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
      paddingVertical: verticalScale(10),
      paddingHorizontal: moderateScale(12),
      fontSize: moderateScale(14),
      color: theme.colors.text.primary,
      backgroundColor: "#F9F9F9",
    },

    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between", // ✅ checkmark right side
      paddingHorizontal: moderateScale(14),
      paddingVertical: verticalScale(12),
    },

    selectedOption: {
      backgroundColor: "#FFF3EB", // light orange background
    },

    optionText: {
      color: theme.colors.text.primary,
      fontSize: moderateScale(14),
      flex: 1,
    },

    selectedText: {
      fontWeight: "600",
      color: "#1D2844",
    },

    emptyText: {
      textAlign: "center",
      color: theme.colors.text.secondary,
      paddingVertical: verticalScale(12),
    },

    error: {
      color: theme.colors.error.main,
      fontSize: moderateScale(12),
    },
  });
