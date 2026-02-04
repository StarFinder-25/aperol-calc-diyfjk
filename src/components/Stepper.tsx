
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
  const canDecrease = value > min;
  const canIncrease = value < max;

  const handleDecrease = () => {
    if (canDecrease) {
      console.log(`Stepper: Decreasing ${label} from ${value} to ${value - 1}`);
      onChange(value - 1);
    }
  };

  const handleIncrease = () => {
    if (canIncrease) {
      console.log(`Stepper: Increasing ${label} from ${value} to ${value + 1}`);
      onChange(value + 1);
    }
  };

  const decreaseColor = canDecrease ? colors.primary : colors.disabled;
  const increaseColor = canIncrease ? colors.primary : colors.disabled;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.stepperRow}>
        <TouchableOpacity
          onPress={handleDecrease}
          disabled={!canDecrease}
          style={[styles.button, !canDecrease && styles.buttonDisabled]}
        >
          <IconSymbol
            ios_icon_name="minus.circle.fill"
            android_material_icon_name="remove-circle"
            size={40}
            color={decreaseColor}
          />
        </TouchableOpacity>
        <Text style={styles.value}>{value}</Text>
        <TouchableOpacity
          onPress={handleIncrease}
          disabled={!canIncrease}
          style={[styles.button, !canIncrease && styles.buttonDisabled]}
        >
          <IconSymbol
            ios_icon_name="plus.circle.fill"
            android_material_icon_name="add-circle"
            size={40}
            color={increaseColor}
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
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  button: {
    padding: 4,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    minWidth: 60,
    textAlign: 'center',
  },
});
