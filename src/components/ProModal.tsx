
import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '@/styles/commonStyles';
import { usePro } from '@/contexts/ProContext';
import { useRouter } from 'expo-router';

interface ProModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function ProModal({ visible, onClose }: ProModalProps) {
  const router = useRouter();

  const handleUpgrade = () => {
    console.log('User tapped Upgrade to Pro from modal');
    onClose();
    router.push('/(tabs)/profile');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Pro-versjon</Text>
          <Text style={styles.message}>
            Denne drinken er kun tilgjengelig i Pro-versjonen.
          </Text>
          <Text style={styles.features}>
            Med Pro får du:
          </Text>
          <View style={styles.featureList}>
            <Text style={styles.featureItem}>✓ Hugo Spritz</Text>
            <Text style={styles.featureItem}>✓ Mojito</Text>
            <Text style={styles.featureItem}>✓ Vodka Soda</Text>
            <Text style={styles.featureItem}>✓ Whiskey Sour</Text>
            <Text style={styles.featureItem}>✓ Espresso Martini</Text>
            <Text style={styles.featureItem}>✓ Ingen annonser</Text>
          </View>
          <TouchableOpacity onPress={handleUpgrade} style={styles.upgradeButton}>
            <Text style={styles.upgradeButtonText}>Oppgrader til Pro</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>Lukk</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  features: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  featureList: {
    marginBottom: 20,
    gap: 8,
  },
  featureItem: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  upgradeButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  upgradeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.backgroundAlt,
  },
  closeButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
});
