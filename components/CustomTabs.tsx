import React from 'react';
import { View, TouchableOpacity, Platform } from 'react-native';
import { Text } from '@react-navigation/elements';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { colors, spacingY } from '@/constants/theme';
import { StyleSheet } from 'react-native';
import { verticalScale } from '@/utils/styling';
import * as Icon from 'phosphor-react-native';
import statistics from '@/app/(tabs)/statistics';
import Wallet from '@/app/(tabs)/wallet';
import Profile from '@/app/(tabs)/profile';

export default function CustomTabs({ state, descriptors, navigation }: BottomTabBarProps) {
  
  const tabbarIcons: any = {
    index: (isFocused: Boolean) => (
      <Icon.House 
        size={verticalScale(30)}
        weight={isFocused ? 'fill' : 'regular'}
        color={isFocused ? colors.primary : colors.neutral400}
      />
    ),
    statistics: (isFocused: Boolean) => (
      <Icon.ChartBar 
        size={verticalScale(30)}
        weight={isFocused ? 'fill' : 'regular'}
        color={isFocused ? colors.primary : colors.neutral400}
      />
    ),
    wallet: (isFocused: Boolean) => (
      <Icon.Wallet 
        size={verticalScale(30)}
        weight={isFocused ? 'fill' : 'regular'}
        color={isFocused ? colors.primary : colors.neutral400}
      />
    ),
    profile: (isFocused: Boolean) => (
      <Icon.User
        size={verticalScale(30)}
        weight={isFocused ? 'fill' : 'regular'}
        color={isFocused ? colors.primary : colors.neutral400}
      />
    ),
  };

  return (
    <View style={styles.tabbar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];

        const label: any =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.name}
            accessibilityState={isFocused ? { selected: true } : {}}
            testID={options.tabBarButtonTestID}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabbarItem}
          >
            
            {tabbarIcons[route.name] && tabbarIcons[route.name](isFocused)}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}


const styles = StyleSheet.create({

  tabbar:{
     flexDirection: 'row', 
     width: '100%',
      height: Platform.OS === 'ios' ? verticalScale(73) : verticalScale(60),
      backgroundColor: colors.neutral800,
      justifyContent: 'space-around',
      alignItems: 'center',
      borderTopColor: colors.neutral700,
      borderTopWidth: 1,
  },
  tabbarItem:{
    marginBottom:Platform.OS==='ios'?spacingY._10:spacingY._10,
    justifyContent:'center',
    alignItems:'center',
  }
  
});