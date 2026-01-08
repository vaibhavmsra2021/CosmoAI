import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to CosmoAI!</Text>
      <Text style={styles.subtitle}>Your AI Skin Care Companion</Text>
    </View>
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#1A1A1A',
    padding: 20,
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DDD4FF',
    marginBottom: 10,
    textAlign: 'center',
  subtitle: {
    fontSize: 16,
    color: '#A259FF',
    textAlign: 'center',
