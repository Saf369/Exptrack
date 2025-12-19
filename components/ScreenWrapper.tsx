import { Dimensions, Platform, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ScreenWrapperProps } from '@/types'
import { colors } from '@/constants/theme';
const {height}=Dimensions.get('window');
const screenWrapper = ({style,children}:ScreenWrapperProps) => {
let paddingTop=Platform.OS=='ios'?height*0.05:50;
  return (
    <View style={[{
      flex:1,
      paddingTop,
      backgroundColor:colors.neutral900
    },style]}>
      <StatusBar barStyle={"light-content"}/>
      {children}

    </View>
  )
}

export default screenWrapper

const styles = StyleSheet.create({})
