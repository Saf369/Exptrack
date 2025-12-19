import { StyleSheet, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import ScreenWrapper from '@/components/ScreenWrapper'
import Typo from '@/components/Typo'
import { verticalScale } from '@/utils/styling'
import { colors, spacingX, spacingY } from '@/constants/theme'
import Btton from '@/components/Btton'
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated'
import { useRouter } from 'expo-router'
const Welcome = () => {

  const router=useRouter();
  return (
    <ScreenWrapper>
      <View style={styles.container}>

        {/* TOP SECTION → login + image */}
        <View>
          <TouchableOpacity onPress={()=>router.push('/(auth)/Login')} style={styles.loginButton}>
            <Typo fontWeight={"500"}>Sign in</Typo>
          </TouchableOpacity>

          <Animated.Image
            entering={FadeIn.duration(1000)}
            style={styles.welcomeImage}
            resizeMode="contain"
            source={require('../../assets/images/welcome.png')}
          />
        </View>

        {/* FOOTER SECTION */}
        <View style={styles.footer}>

          {/* Text */}
          <Animated.View entering={FadeInDown.duration(1000).springify().damping(12)} style={{ alignItems: 'center' }}>
            <Typo size={30} fontWeight={"800"}>Always Take control</Typo>
            <Typo size={30} fontWeight={"800"}>of your finances</Typo>
          </Animated.View>

          <Animated.View entering={FadeInDown.duration(1000).delay(100).springify().damping(12)} style={{ alignItems: 'center', gap: 2 }}>
            <Typo size={17} color={colors.textLight}>
              Finances must be arranged for
            </Typo>
            <Typo size={17} color={colors.textLight}>
              a better lifestyle in future.
            </Typo>
          </Animated.View>

          {/* BUTTON inside footer */}
          <Animated.View entering={FadeInDown.duration(1000).delay(200).springify().damping(12)} style={styles.buttonContainer}>
            <Btton onPress={()=>router.push('/(auth)/Register')}>
              <Typo size={20} color={colors.neutral900} fontWeight={'600'}>Get Started</Typo>
            </Btton>
          </Animated.View>
        </View>

      </View>
    </ScreenWrapper>
  )
}

export default Welcome

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingTop: spacingY._7,
  },

  welcomeImage: {
    width: "100%",
    height: verticalScale(300),
    alignSelf: "center",
    marginTop: verticalScale(100),
  },

  loginButton: {
    alignSelf: "flex-end",
    marginRight: spacingX._20,
  },

  footer: {
    backgroundColor: colors.neutral900,
    alignItems: "center",
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(20),
    shadowColor: "white",
    shadowOffset: { width: 0, height: -10 },
    elevation: 10,
    shadowRadius: 25,
    shadowOpacity: 0.15,
  },

  buttonContainer: {
    width: "100%",
    paddingHorizontal: spacingX._25,
    marginTop: verticalScale(20),
  },
})
