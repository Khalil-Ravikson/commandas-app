import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';
import { theme } from '../styles/theme';

export const AppTextInput = (props: TextInputProps) => (
  <TextInput style={styles.input} placeholderTextColor={theme.colors.secondary} {...props} />
);

const styles = StyleSheet.create({
  input: { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.borderRadius.md, padding: 12, fontSize: 16, color: theme.colors.textPrimary },
});