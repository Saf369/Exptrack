import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Btton from '@/components/Btton'
import Typo from '@/components/Typo'
import { colors } from '@/constants/theme'
import { auth } from '@/config/firebase'
import { signOut } from 'firebase/auth'
import { useAuth } from '@/contexts/AuthContext'
import ScreenWrapper from '@/components/ScreenWrapper'

const Home = () => {
   const {user}=useAuth();

   console.log("user",user);

  // const handleLogout=async()=>{
  //   await signOut(auth);
  // }
  return (
    <ScreenWrapper>
      <Typo>Home</Typo>
      {/* <Btton onPress={handleLogout}>
        <Typo color={colors.black}>
          Logout
        </Typo>
      </Btton> */}
    </ScreenWrapper>
  )
}

export default Home

const styles = StyleSheet.create({})