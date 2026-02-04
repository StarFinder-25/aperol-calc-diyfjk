
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share, Platform } from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { colors, commonStyles } from '@/styles/commonStyles';
import { drinkRecipes } from '@/src/lib/drinkRecipes';
import { calculateIngredients, formatBottleCount } from '@/src/lib/calculations';
import { IconSymbol } from '@/components/IconSymbol';
import AdBanner from '@/components/AdBanner';
import { usePro } from '@/contexts/ProContext';

export default function ResultsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { isProUser } = usePro();

  const people = parseInt(params.people as string, 10);
  const drinksPerPerson = parseInt(params.drinksPerPerson as string, 10);
  const drinkId = params.drinkId as string;
  const roundUpBottles = params.roundUpBottles === 'true';

  const selectedDrink = useMemo(() => {
    return drinkRecipes.find((d) => d.id === drinkId);
  }, [drinkId]);

  const results = useMemo(() => {
    if (!selectedDrink) return [];
    console.log('Calculating with roundUpBottles:', roundUpBottles);
    return calculateIngredients(people, drinksPerPerson, selectedDrink.ingredients, roundUpBottles);
  }, [people, drinksPerPerson, selectedDrink, roundUpBottles]);

  const totalDrinks = people * drinksPerPerson;

  const handleShare = async () => {
    console.log('User tapped Share button');
    const drinkName = selectedDrink?.name || 'drink';
    const shareText = `AperolCalc - Handleliste for ${totalDrinks} ${drinkName}\n\n${results
      .map((r) => {
        if (r.unit === 'estimate') {
          return `${r.ingredientName}: ${r.estimate}`;
        }
        const bottleText = formatBottleCount(r.bottles);
        const flaskeWord = r.bottles === 1 ? 'flaske' : 'flasker';
        return `${r.ingredientName}: ${r.totalMl} ml (${bottleText} ${flaskeWord})`;
      })
      .join('\n')}`;

    try {
      await Share.share({
        message: shareText,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleBack = () => {
    console.log('User tapped Back button');
    router.back();
  };

  const topPadding = Platform.OS === 'android' ? 48 : 0;
  const bottomPadding = isProUser ? 120 : 180;

  return (
    <View style={[commonStyles.container, { paddingTop: topPadding }]}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPadding }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={commonStyles.title}>Resultat</Text>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryText}>Totale drinker</Text>
            <Text style={styles.summaryValue}>{totalDrinks}</Text>
            <Text style={styles.summaryDrink}>{selectedDrink?.name}</Text>
          </View>
        </View>

        <View style={commonStyles.card}>
          <Text style={styles.shoppingListTitle}>Handleliste</Text>
          {results.map((result, index) => {
            if (result.unit === 'estimate') {
              return (
                <View key={index} style={styles.ingredientRow}>
                  <View style={styles.ingredientLeft}>
                    <Text style={styles.ingredientName}>{result.ingredientName}</Text>
                  </View>
                  <Text style={styles.ingredientEstimate}>{result.estimate}</Text>
                </View>
              );
            }

            const bottleText = formatBottleCount(result.bottles);
            const flaskeWord = result.bottles === 1 ? 'flaske' : 'flasker';

            return (
              <View key={index} style={styles.ingredientRow}>
                <View style={styles.ingredientLeft}>
                  <Text style={styles.ingredientName}>{result.ingredientName}</Text>
                  <Text style={styles.ingredientMl}>{result.totalMl} ml</Text>
                </View>
                <View style={styles.ingredientRight}>
                  <Text style={styles.ingredientBottles}>{bottleText}</Text>
                  <Text style={styles.ingredientBottlesLabel}>{flaskeWord}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
            <IconSymbol
              ios_icon_name="square.and.arrow.up"
              android_material_icon_name="share"
              size={20}
              color={colors.backgroundAlt}
            />
            <Text style={styles.shareButtonText}>Del</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Text style={styles.backButtonText}>Tilbake</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Show banner ad at bottom for non-pro users */}
      <AdBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 24,
  },
  summaryCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginTop: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.backgroundAlt,
    opacity: 0.9,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.backgroundAlt,
    marginBottom: 8,
  },
  summaryDrink: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.backgroundAlt,
    opacity: 0.9,
  },
  shoppingListTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  ingredientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  ingredientLeft: {
    flex: 1,
  },
  ingredientName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  ingredientMl: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  ingredientEstimate: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  ingredientRight: {
    alignItems: 'flex-end',
  },
  ingredientBottles: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
  },
  ingredientBottlesLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
    marginTop: 24,
  },
  shareButton: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  shareButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.backgroundAlt,
  },
  backButton: {
    backgroundColor: colors.backgroundAlt,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
});
