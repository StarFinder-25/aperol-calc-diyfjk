
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors } from '@/styles/commonStyles';
import { DrinkRecipe } from '@/src/lib/drinkRecipes';
import { IconSymbol } from '@/components/IconSymbol';

interface DrinkPickerProps {
  drinks: DrinkRecipe[];
  selectedDrinkId: string;
  onSelectDrink: (drinkId: string) => void;
  onProDrinkTap: () => void;
}

export default function DrinkPicker({
  drinks,
  selectedDrinkId,
  onSelectDrink,
  onProDrinkTap,
}: DrinkPickerProps) {
  const handleDrinkPress = (drink: DrinkRecipe) => {
    if (drink.isPro) {
      console.log(`User tapped PRO drink: ${drink.name}`);
      onProDrinkTap();
    } else {
      console.log(`User selected drink: ${drink.name}`);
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
          const isPro = drink.isPro;

          return (
            <TouchableOpacity
              key={drink.id}
              onPress={() => handleDrinkPress(drink)}
              style={[
                styles.drinkCard,
                isSelected && styles.drinkCardSelected,
                isPro && styles.drinkCardPro,
              ]}
            >
              {isPro && (
                <View style={styles.lockBadge}>
                  <IconSymbol
                    ios_icon_name="lock.fill"
                    android_material_icon_name="lock"
                    size={14}
                    color={colors.backgroundAlt}
                  />
                </View>
              )}
              <Text
                style={[
                  styles.drinkName,
                  isSelected && styles.drinkNameSelected,
                  isPro && styles.drinkNamePro,
                ]}
              >
                {drink.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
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
  scrollContent: {
    paddingRight: 20,
  },
  drinkCard: {
    backgroundColor: colors.backgroundAlt,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 12,
    minWidth: 140,
    position: 'relative',
  },
  drinkCardSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  drinkCardPro: {
    backgroundColor: colors.disabled,
    borderColor: colors.disabled,
    opacity: 0.7,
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
  drinkNamePro: {
    color: colors.textSecondary,
  },
  lockBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: colors.proLock,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
