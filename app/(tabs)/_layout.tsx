import { useScrollContext } from '@/contexts/ScrollContext';
import { useScrollContext } from '@/contexts/ScrollContext';
import { useScrollContext } from '@/contexts/ScrollContext';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, View } from 'react-native';
import { Animated, Image, StyleSheet, View } from 'react-native';
import { Animated, Image, StyleSheet, View } from 'react-native';
  const animatedValue = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: isAtTop ? 1 : 0,
      tension: 100,
  const { isAtTop } = useScrollContext();
  const animatedValue = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: isAtTop ? 1 : 0,
      tension: 100,
      friction: 10,
      useNativeDriver: true,
    }).start();
  }, [isAtTop, animatedValue]);
  
      friction: 10,
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#363631',
            borderTopWidth: 0,
            paddingTop: 16,
            width: 250,
            height: 70,
            position: 'absolute',
            bottom: 15,
            left: '50%',
            marginLeft: "15%", // Half of width to center
            borderRadius: 100,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
            opacity: animatedValue,
            transform: [
              { 
                translateY: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                })
              }
            ],
            pointerEvents: isAtTop ? 'auto' : 'none',
          },
            paddingTop: 16,
            width: 250,
            height: 70,
            position: 'absolute',
            bottom: 15,
            left: '50%',
            marginLeft: "15%", // Half of width to center
            borderRadius: 100,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
            opacity: animatedValue,
            transform: [
              { 
                translateY: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                })
              }
            ],
            pointerEvents: isAtTop ? 'auto' : 'none',
          },
            paddingTop: 16,
            width: 250,
            height: 70,
            position: 'absolute',
            bottom: 15,
            left: '50%',
            marginLeft: "15%", // Half of width to center
            borderRadius: 100,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
            opacity: animatedValue,
            transform: [
              { 
                translateY: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                })
              }
            ],
    </View>
            pointerEvents: isAtTop ? 'auto' : 'none',
          },
            shadowRadius: 8,
            elevation: 8,
            opacity: animatedValue,
            transform: [
              { 
                translateY: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                })
              }
            ],
            pointerEvents: isAtTop ? 'auto' : 'none',
          },
    </View>
    </View>
    </View>