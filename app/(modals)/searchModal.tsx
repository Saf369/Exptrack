import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { colors, spacingX, spacingY } from '@/constants/theme'
import { scale, verticalScale } from '@/utils/styling'
import ScreenWrapper from '@/components/ScreenWrapper'
import ModalWrapper from '@/components/ModalWrapper'
import { Header } from '@react-navigation/elements'
import BackButton from '@/components/BackButton'
import * as Icon from 'phosphor-react-native'
import Typo from '@/components/Typo'
import ToInput from '@/components/ToInput'
import { TransactionType, UserDataType, WalletType } from '@/types'
import Btton from '@/components/Btton'
import { useAuth } from '@/contexts/AuthContext'
import { updateUser } from '@/services/userServices'
import { useLocalSearchParams, useRouter } from 'expo-router'
import ImageUpload from '@/components/ImageUpload'
import { createOrUpdateWallet } from '@/services/walletServices'
import { deleteWallet } from '@/services/walletServices'
import { limit, orderBy, where } from 'firebase/firestore'
import useFetchData from '@/hooks/useFetchData'
import TransactionList from '@/components/TransactionList'


const SearchModal = () => {

    const { user, updateUserData } = useAuth();

   
    const [Loading, setLoading] = useState(false);
    const router = useRouter();
    const[search, setSearch] = useState("")


     const constraints=[
    where("userId","==",user?.uid),
    orderBy("date","desc"),
    limit(30) 
  ];

    const {
    data: allTransactions,
    loading:transactionsLoading,
    error } = useFetchData<TransactionType>(user?.uid ? "transactions" : "", constraints);


    const filterTransactions = allTransactions?.filter((item)=>{
        if(search.length>1){
           if(item.category!.toLowerCase().includes(search.toLowerCase()) ||
            item.type!.toLowerCase().includes(search.toLowerCase()) ||
            item.description!.toLowerCase().includes(search.toLowerCase())){
                return true
            }
            return false
        }

        

        return true
    });









    return (
        <ModalWrapper style={{backgroundColor: colors.neutral900}}>
            <View style={styles.container}>
                <Header
                    title={"Search"}
                    headerLeft={() => <BackButton />}
                    headerStyle={{ backgroundColor: colors.neutral900 }}
                    headerTitleStyle={{ color: colors.white, fontSize: scale(24), fontWeight: '600' }}
                    headerTitleAlign="center"
                    headerTitleContainerStyle={{ justifyContent: 'flex-start', paddingTop: 0 }}

                />


                {/* form*/}
                <ScrollView contentContainerStyle={styles.form}>



                    <View style={styles.inputContainer}>
                        <Typo color={colors.neutral200}>
                            Wallet Name
                        </Typo>
                        <ToInput
                            placeholder="Salary"
                            value={search}
                            placeholderTextColor={colors.neutral400}
                            containerStyle={{backgroundColor: colors.neutral800}}
                            onChangeText={value => { setSearch(value) }}
                        />
                    </View>
                     
                     <View>
                        <TransactionList
                        data={filterTransactions}
                        title="Recent Transactions"
                        loading={transactionsLoading}
                        emptyListMessage='No transaction Added Yet' />
                     </View>

                    


                </ScrollView>


            </View>

        </ModalWrapper>
    )
}

export default SearchModal

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "space-between",
        paddingHorizontal: spacingY._20,
        paddingVertical: spacingY._30,

    },


    form: {
        gap: spacingY._30,
        marginTop: spacingY._15
    },


    avatarContainer: {
        position: "relative",

        alignSelf: "center",
    },


    
    inputContainer: {
        gap: spacingY._10
    }

})