
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, commonStyles } from '@/styles/commonStyles';
import Stepper from '@/src/components/Stepper';
import DrinkPicker from '@/src/components/DrinkPicker';
import ProModal from '@/src/components/ProModal';
import AdBanner from '@/components/AdBanner';
import { drinkRecipes } from '@/src/lib/drinkRecipes';
import { usePro } from '@/contexts/ProContext';
import { useSettings } from '@/contexts/SettingsContext';
import { useAds } from '@/contexts/AdContext';
import { useInterstitialAd } from '@/hooks/useInterstitialAd';

export default function HomeScreen() {
  const router = useRouter();
  const { isProUser } = usePro();
  const { roundUpBottles } = useSettings();
  const { incrementCalculationCount, shouldShowInterstitial, resetInterstitialFlag } = useAds();
  const { showAd, isLoaded } = useInterstitialAd();
  
  const [people, setPeople] = useState(6);
  const [drinksPerPerson, setDrinksPerPerson] = useState(2);
  const [selectedDrinkId, setSelectedDrinkId] = useState('aperol-spritz');
  const [showProModal, setShowProModal] = useState(false);

  useEffect(() => {
    // Show interstitial ad if needed (only for non-pro users)
    if (shouldShowInterstitial && !isProUser && isLoaded) {
      console.log('Showing interstitial ad after calculation');
      showAd();
      resetInterstitialFlag();
    }
  }, [shouldShowInterstitial, isProUser, isLoaded]);

  const handleCalculate = () => {
    console.log('User tapped Calculate button', { people, drinksPerPerson, selectedDrinkId, roundUpBottles });
    const selectedDrink = drinkRecipes.find((d) => d.id === selectedDrinkId);
    if (!selectedDrink) {
      console.error('Selected drink not found');
      return;
    }

    // Increment calculation count for ad tracking
    if (!isProUser) {
      incrementCalculationCount();
    }

    router.push({
      pathname: '/results',
      params: {
        people: people.toString(),
        drinksPerPerson: drinksPerPerson.toString(),
        drinkId: selectedDrinkId,
        roundUpBottles: roundUpBottles.toString(),
      },
    });
  };

  const handleReset = () => {
    console.log('User tapped Reset button');
    setPeople(6);
    setDrinksPerPerson(2);
    setSelectedDrinkId('aperol-spritz');
  };

  const topPadding = Platform.OS === 'android' ? 48 : 0;
  const bottomPadding = isProUser ? 120 : 180;

  return (
    <View style={[commonStyles.container, { paddingTop: topPadding }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPadding }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={commonStyles.title}>AperolCalc</Text>
          <Text style={commonStyles.subtitle}>
            Skriv inn antall personer og hvor mange drinker hver skal ha.
          </Text>
        </View>

        <View style={[commonStyles.card, styles.calculatorCard]}>
          <Stepper
            label="Antall personer"
            value={people}
            min={1}
            max={50}
            onChange={setPeople}
          />

          <Stepper
            label="Drinker per person"
            value={drinksPerPerson}
            min={1}
            max={10}
            onChange={setDrinksPerPerson}
          />

          <DrinkPicker
            drinks={drinkRecipes}
            selectedDrinkId={selectedDrinkId}
            onSelectDrink={setSelectedDrinkId}
            onProDrinkTap={() => setShowProModal(true)}
            isProUser={isProUser}
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity onPress={handleCalculate} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Beregn</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleReset} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <ProModal visible={showProModal} onClose={() => setShowProModal(false)} />
      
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
  calculatorCard: {
    marginBottom: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.backgroundAlt,
  },
  secondaryButton: {
    backgroundColor: colors.backgroundAlt,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
});
