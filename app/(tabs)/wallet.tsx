import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import ScreenWrapper from '@/components/ScreenWrapper'
import { colors, radius, spacingX, spacingY } from '@/constants/theme'
import { verticalScale } from '@/utils/styling'
import Typo from '@/components/Typo'
import * as Icons from 'phosphor-react-native'
import { useRouter } from 'expo-router'
import useFetchData from '@/hooks/useFetchData'
import { WalletType } from '@/types'
import { useAuth } from '@/contexts/AuthContext'
import { orderBy, where } from 'firebase/firestore'
import Loading from '@/components/Loading'
import WalletListItems from '@/components/WalletListItems'


const Wallet = () => {

  const { user } = useAuth();
  const router = useRouter();
  const {
    data: wallets,
    loading,
    error } = useFetchData<WalletType>(user?.uid ? "wallets" : "", [
      where("userId", "==", user?.uid),
      orderBy("created", "desc")
    ])

  console.log(loading);
  console.log("wallets", wallets.length);
  const getTotalBalance = () => {
    return wallets.reduce((total, item) => {
      return total =total + (item.amount || 0)
    }, 0)
  }

  return (
    <ScreenWrapper style={{ backgroundColor: colors.black }}>
      <View style={styles.container}>
        {/* balance view */}
        <View style={styles.balanceView}>
          <View style={{ alignItems: "center" }}>
            <Typo size={45} fontWeight={'500'}>
              ${getTotalBalance().toFixed(2)}
            </Typo>
            <Typo size={16} color={colors.neutral300}>
              Total Balance
            </Typo>
          </View>
        </View>
        {/* wallets view */}
        <View style={styles.wallets}>
          <View style={styles.flexRow}>
            <Typo size={20} fontWeight={'500'} color={colors.neutral300}>
              My Wallets
            </Typo>
            <TouchableOpacity onPress={() => router.push("/(modals)/walletModal")}>
              <Icons.PlusCircleIcon
                weight="fill"
                color={colors.primary}
                size={verticalScale(33)}
              />
            </TouchableOpacity>
          </View>


          {loading && <Loading />}
           <FlatList
            data={wallets}
            renderItem={({item,index})=>{
              return <WalletListItems item={item} index={index} router={router}/>
            }}
           contentContainerStyle={styles.listStyle}
           />
        </View>
      </View>
    </ScreenWrapper>
  )
}

export default Wallet

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },

  balanceView: {
    height: verticalScale(160),
    backgroundColor: colors.black,
    justifyContent: "center",
    alignItems: "center",
  },

  flexRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacingY._10,
  },

  wallets: {
    flex: 1,
    backgroundColor: colors.neutral900,
    borderTopRightRadius: radius._30,
    borderTopLeftRadius: radius._30,
    padding: spacingX._20,
    paddingTop: spacingX._25,
  },

  listStyle: {
    paddingVertical: spacingY._25,
    paddingTop: spacingY._15,
  },
})