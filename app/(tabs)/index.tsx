import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Btton from '@/components/Btton'
import Typo from '@/components/Typo'
import { colors, spacingX, spacingY } from '@/constants/theme'
import { auth } from '@/config/firebase'
import { signOut } from 'firebase/auth'
import { useAuth } from '@/contexts/AuthContext'
import ScreenWrapper from '@/components/ScreenWrapper'
import { verticalScale } from '@/utils/styling'
import * as Icons from 'phosphor-react-native'
import HomeCard from '@/components/HomeCard'
import TransactionList from '@/components/TransactionList'
import { useRouter } from 'expo-router'
import { limit, orderBy, where } from 'firebase/firestore'
import useFetchData from '@/hooks/useFetchData'
import { TransactionType } from '@/types'


const Home = () => {
  const { user } = useAuth();
  console.log("user", user);

  const router = useRouter();

  const constraints=[
    where("userId","==",user?.uid),
    orderBy("date","desc"),
    limit(30) 
  ];

    const {
    data: recentTransactions,
    loading:transactionsLoading,
    error } = useFetchData<TransactionType>(user?.uid ? "transactions" : "", constraints);


  return (
    <ScreenWrapper>

      <View style={styles.container}>

        {/*HEADER*/}

        <View style={styles.header}>
          <View style={{ gap: 4 }}>
            <Typo size={16} color={colors.neutral400}>Hello,</Typo>
            <Typo size={25} fontWeight='500' color={colors.neutral100}>{user?.name}</Typo>
          </View>
          <TouchableOpacity style={styles.searchIcon} onPress={() => router.push("/(modals)/searchModal")}>
            <Icons.MagnifyingGlassIcon
              size={verticalScale(22)}
              color={colors.neutral200}
            />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollViewStyle}
          showsVerticalScrollIndicator={false}>

          {/* CARD*/}

          <View >

            <HomeCard />


          </View>

          <TransactionList
            data={recentTransactions}
            title="Recent Transactions"
            loading={transactionsLoading}
            emptyListMessage='No transaction Added Yet' />

        </ScrollView>


        <Btton style={styles.floatingButton} onPress={() => router.push("/(modals)/transactionModal")}>
          <Icons.Plus
            size={verticalScale(22)}
            color={colors.black}
            weight="bold"
          />
        </Btton>



      </View>
    </ScreenWrapper>
  )
}

export default Home

const styles = StyleSheet.create({


  container: {
    flex: 1,
    paddingHorizontal: spacingX._20,
    marginTop: verticalScale(8),
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacingY._10,
  },

  searchIcon: {
    backgroundColor: colors.neutral700,
    padding: spacingX._10,
    borderRadius: 50,
  },

  floatingButton: {
    height: verticalScale(50),
    width: verticalScale(50),
    borderRadius: 100,
    position: "absolute",
    bottom: verticalScale(30),
    right: verticalScale(30),
  },

  scrollViewStyle: {
    marginTop: spacingY._10,
    paddingBottom: verticalScale(100),
    gap: spacingY._25,
  },



})