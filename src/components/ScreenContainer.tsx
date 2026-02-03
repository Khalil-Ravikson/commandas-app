import React from 'react';
import { View, StyleSheet, SafeAreaView, ViewProps } from 'react-native';
import { theme } from '../styles/theme';

export const ScreenContainer = ({ children, style }: ViewProps) => (
  <SafeAreaView style={styles.safeArea}>
    <View style={[styles.container, style]}>{children}</View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background },
  container: { flex: 1, padding: theme.spacing.md },
});