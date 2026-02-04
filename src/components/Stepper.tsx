
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { IconSymbol } from '@/components/IconSymbol';
import { colors } from '@/styles/commonStyles';

interface StepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export default function Stepper({ label, value, min, max, onChange }: StepperProps) {
  const handleDecrease = () => {
    if (value > min) {
      console.log(`Decreasing ${label} from ${value} to ${value - 1}`);
      onChange(value - 1);
    }
  };

  const handleIncrease = () => {
    if (value < max) {
      console.log(`Increasing ${label} from ${value} to ${value + 1}`);
      onChange(value + 1);
    }
  };

  const isMinDisabled = value <= min;
  const isMaxDisabled = value >= max;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.controls}>
        <TouchableOpacity
          onPress={handleDecrease}
          disabled={isMinDisabled}
          style={[styles.button, isMinDisabled && styles.buttonDisabled]}
        >
          <IconSymbol
            ios_icon_name="minus.circle.fill"
            android_material_icon_name="remove-circle"
            size={32}
            color={isMinDisabled ? colors.disabled : colors.primary}
          />
        </TouchableOpacity>

        <View style={styles.valueContainer}>
          <Text style={styles.value}>{value}</Text>
        </View>

        <TouchableOpacity
          onPress={handleIncrease}
          disabled={isMaxDisabled}
          style={[styles.button, isMaxDisabled && styles.buttonDisabled]}
        >
          <IconSymbol
            ios_icon_name="plus.circle.fill"
            android_material_icon_name="add-circle"
            size={32}
            color={isMaxDisabled ? colors.disabled : colors.primary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  button: {
    padding: 8,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  valueContainer: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 32,
    minWidth: 80,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.cardBorder,
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
  },
});
