import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { theme } from '../styles/theme';

export const Card = ({ children, style }: ViewProps) => <View style={[styles.card, style]}>{children}</View>;

const styles = StyleSheet.create({
  card: { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, ...theme.shadows.sm },
});