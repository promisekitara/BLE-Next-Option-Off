import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../utils/colors';

export const Card = ({ children, style = {}, noShadow = false }) => {
  return (
    <View style={[styles.card, noShadow && styles.noShadow, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  noShadow: {
    shadowOpacity: 0,
    elevation: 0,
  },
});
