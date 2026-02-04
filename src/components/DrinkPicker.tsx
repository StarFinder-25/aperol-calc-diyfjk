
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { IconSymbol } from '@/components/IconSymbol';
import { DrinkRecipe } from '@/src/lib/drinkRecipes';
import { colors } from '@/styles/commonStyles';

interface DrinkPickerProps {
  drinks: DrinkRecipe[];
  selectedDrinkId: string;
  onSelectDrink: (drinkId: string) => void;
  onProDrinkTap: () => void;
  isProUser: boolean;
}

export default function DrinkPicker({
  drinks,
  selectedDrinkId,
  onSelectDrink,
  onProDrinkTap,
  isProUser,
}: DrinkPickerProps) {
  const handleDrinkPress = (drink: DrinkRecipe) => {
    if (drink.isPro && !isProUser) {
      console.log('User tapped locked PRO drink:', drink.name);
      onProDrinkTap();
    } else {
      console.log('User selected drink:', drink.name);
      onSelectDrink(drink.id);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Velg drink</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {drinks.map((drink) => {
          const isSelected = drink.id === selectedDrinkId;
          const isLocked = drink.isPro && !isProUser;
          const isUnlocked = drink.isPro && isProUser;

          return (
            <TouchableOpacity
              key={drink.id}
              onPress={() => handleDrinkPress(drink)}
              style={[
                styles.drinkCard,
                isSelected && styles.drinkCardSelected,
                isLocked && styles.drinkCardLocked,
              ]}
            >
              <View style={styles.drinkContent}>
                <Text
                  style={[
                    styles.drinkName,
                    isSelected && styles.drinkNameSelected,
                    isLocked && styles.drinkNameLocked,
                  ]}
                >
                  {drink.name}
                </Text>
                {isLocked && (
                  <IconSymbol
                    ios_icon_name="lock.fill"
                    android_material_icon_name="lock"
                    size={16}
                    color={colors.proLock}
                  />
                )}
                {isUnlocked && (
                  <IconSymbol
                    ios_icon_name="star.fill"
                    android_material_icon_name="star"
                    size={16}
                    color={colors.highlight}
                  />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  scrollContent: {
    gap: 12,
    paddingRight: 20,
  },
  drinkCard: {
    backgroundColor: colors.backgroundAlt,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    minWidth: 140,
  },
  drinkCardSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  drinkCardLocked: {
    backgroundColor: colors.background,
    borderColor: colors.disabled,
    opacity: 0.7,
  },
  drinkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  drinkName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  drinkNameSelected: {
    color: colors.backgroundAlt,
  },
  drinkNameLocked: {
    color: colors.proLock,
  },
});
