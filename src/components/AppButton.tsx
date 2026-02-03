import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { theme } from '../styles/theme';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'danger' | 'secondary';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
}

export const AppButton = ({ title, onPress, variant = 'primary', disabled, loading, style }: AppButtonProps) => (
  <TouchableOpacity onPress={onPress} style={[styles.button, styles[variant], (disabled || loading) && styles.disabled, style]} disabled={disabled || loading}>
    {loading ? <ActivityIndicator color={theme.colors.surface} /> : <Text style={styles.text}>{title}</Text>}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: { paddingVertical: 12, paddingHorizontal: theme.spacing.lg, borderRadius: theme.borderRadius.md, alignItems: 'center', justifyContent: 'center', minHeight: 48 },
  text: { color: theme.colors.surface, fontSize: 16, fontWeight: 'bold' },
  primary: { backgroundColor: theme.colors.primary },
  danger: { backgroundColor: theme.colors.danger },
  secondary: { backgroundColor: theme.colors.secondary },
  disabled: { opacity: 0.6 },
});