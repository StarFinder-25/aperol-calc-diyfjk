
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Platform, Switch, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/IconSymbol';
import { colors, commonStyles } from '@/styles/commonStyles';
import { useSettings } from '@/contexts/SettingsContext';
import { usePro } from '@/contexts/ProContext';

export default function ProfileScreen() {
  const { roundUpBottles, setRoundUpBottles } = useSettings();
  const { isProUser, purchasePro, restorePurchases, isPurchasing } = usePro();
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  const topPadding = Platform.OS === 'android' ? 48 : 0;

  const handlePurchasePro = async () => {
    try {
      console.log('User tapped Purchase Pro button');
      await purchasePro();
      Alert.alert('Suksess!', 'Du har nå tilgang til alle drinker og ingen annonser!');
    } catch (error: any) {
      if (error.message !== 'User cancelled') {
        Alert.alert('Feil', 'Kunne ikke fullføre kjøpet. Prøv igjen senere.');
      }
    }
  };

  const handleRestorePurchases = async () => {
    try {
      console.log('User tapped Restore Purchases button');
      await restorePurchases();
      Alert.alert('Suksess!', 'Kjøp gjenopprettet!');
    } catch (error) {
      Alert.alert('Ingen kjøp funnet', 'Ingen tidligere kjøp ble funnet på denne kontoen.');
    }
  };

  return (
    <View style={[commonStyles.container, { paddingTop: topPadding }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={commonStyles.title}>Innstillinger</Text>
        </View>

        {/* Pro Status Card */}
        <View style={[commonStyles.card, styles.proCard]}>
          <View style={styles.proHeader}>
            <IconSymbol
              ios_icon_name="star.fill"
              android_material_icon_name="star"
              size={32}
              color={isProUser ? colors.highlight : colors.proLock}
            />
            <Text style={styles.proTitle}>
              {isProUser ? 'Pro-versjon aktiv' : 'Oppgrader til Pro'}
            </Text>
          </View>
          
          {isProUser ? (
            <Text style={styles.proDescription}>
              Du har tilgang til alle drinker og ingen annonser. Takk for støtten!
            </Text>
          ) : (
            <>
              <Text style={styles.proDescription}>
                Få tilgang til alle drinker (Hugo Spritz, Mojito, Vodka Soda, Whiskey Sour, Espresso Martini) og fjern alle annonser.
              </Text>
              <TouchableOpacity
                onPress={handlePurchasePro}
                style={styles.purchaseButton}
                disabled={isPurchasing}
              >
                <Text style={styles.purchaseButtonText}>
                  {isPurchasing ? 'Behandler...' : 'Kjøp Pro (engangskjøp)'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleRestorePurchases}
                style={styles.restoreButton}
              >
                <Text style={styles.restoreButtonText}>Gjenopprett kjøp</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Settings Card */}
        <View style={commonStyles.card}>
          <Text style={styles.sectionTitle}>Beregningsinnstillinger</Text>
          
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Text style={styles.settingLabel}>Rund opp flasker</Text>
              <Text style={styles.settingDescription}>
                Rund alltid opp til hele flasker (anbefalt)
              </Text>
            </View>
            <Switch
              value={roundUpBottles}
              onValueChange={setRoundUpBottles}
              trackColor={{ false: colors.disabled, true: colors.secondary }}
              thumbColor={roundUpBottles ? colors.primary : '#f4f3f4'}
            />
          </View>
        </View>

        {/* About Card */}
        <View style={commonStyles.card}>
          <Text style={styles.sectionTitle}>Om appen</Text>
          <Text style={styles.aboutText}>
            AperolCalc hjelper deg med å beregne nøyaktig hvor mye du trenger til festen din.
          </Text>
          <Text style={styles.versionText}>Versjon 1.0.0</Text>
        </View>
      </ScrollView>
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
    paddingBottom: 120,
  },
  header: {
    marginBottom: 24,
  },
  proCard: {
    backgroundColor: colors.backgroundAlt,
    borderColor: colors.primary,
    borderWidth: 2,
  },
  proHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  proTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  proDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  purchaseButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  purchaseButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.backgroundAlt,
  },
  restoreButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  restoreButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingLeft: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  aboutText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  versionText: {
    fontSize: 12,
    color: colors.proLock,
    fontStyle: 'italic',
  },
});
