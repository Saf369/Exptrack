import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { colors } from '@/constants/theme'
import{ useRouter } from 'expo-router'
import { useEffect } from 'react';
const index = () => {
    const router=useRouter();
    // useEffect(()=>{
    //   setTimeout(()=>{
    //  router.push('/welcome')  
    
    // },2000);
    // },[])
    
  return (
    <View style={styles.container}>
     <Image
        style={styles.logo}
        resizeMode="contain"
        source={require('../assets/images/splashImage.png')}
        />
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.neutral900,
  },
  logo: {
   aspectRatio: 1,
    height: "20%",
  },
})