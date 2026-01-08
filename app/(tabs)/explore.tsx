import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
export default function ExploreScreen() {
    <View style={styles.container}>
      <Text style={styles.title}>Explore</Text>
      <Text style={styles.subtitle}>Discover more features</Text>
    </View>
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 20,
  },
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
