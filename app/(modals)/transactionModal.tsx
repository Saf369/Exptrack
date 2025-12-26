import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, Pressable, Platform } from 'react-native'
import React, { useEffect, useState } from 'react'
import { colors, radius, spacingX, spacingY } from '@/constants/theme'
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
import { createOrUpdateTransaction, deleteTransaction } from '@/services/transactionServices'
import { Dropdown } from 'react-native-element-dropdown';
import { expenseCategories, transactionTypes } from '@/constants/data'
import useFetchData from '@/hooks/useFetchData'
import { orderBy, where } from 'firebase/firestore'
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import wallet from '../(tabs)/wallet'




const TransactionModal = () => {

  const { user, updateUserData } = useAuth();

  const [transaction, setTransaction] = useState<TransactionType>({
    type: "expense",
    amount: 0,
    category: "",
    description: "",
    date: new Date(),
    image: null,
    walletId: "",
  })


  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date | undefined) => {
    const currentDate = selectedDate || transaction.date;
    setTransaction({ ...transaction, date: currentDate });
    setShowDatePicker(false);
  };
  const [Loading, setLoading] = useState(false);
  const router = useRouter();

  const [showDatePicker, setShowDatePicker] = useState(false);

  const {
    data: wallets,
    loading: walletLoading,
    error: walletError } = useFetchData<WalletType>(user?.uid ? "wallets" : "", [
      where("userId", "==", user?.uid),
      orderBy("created", "desc")
    ])

  type paramType = {
    id: string,
    type: string,
    amount: string,
    category?: string,
    description: string,
    date: string,
    image?: string,
    walletId: string
    userId?: string
  }




  const oldTransaction = useLocalSearchParams<paramType>();

  useEffect(() => {
    if (oldTransaction.id) {
      setTransaction({
        type: oldTransaction.type,
        amount: Number(oldTransaction.amount),
        category: oldTransaction.category || "",
        description: oldTransaction.description || "",
        date: new Date(oldTransaction.date),
        image: oldTransaction.image || null,
        walletId: oldTransaction.walletId,
        userId: oldTransaction.userId || user?.uid
      })
    }
  }, [])



  const onSubmit = async () => {
    const { type, amount, category, description, date, image, walletId } = transaction;

    if (!type || !amount || !date) {
      Alert.alert("Transaction", "Please fill all the fields")
      return;
    }

    console.log("good to go")
    let transactionData: TransactionType = {
      type,
      amount,
      category,
      description,
      date,
      image,
      walletId,
      userId: user?.uid
    }

    console.log(transactionData);

    if(oldTransaction?.id){
      transactionData.id = oldTransaction.id
    }
    setLoading(true);
    const res = await createOrUpdateTransaction(transactionData);
    setLoading(false);
    console.log(res);
    if (res.success) {
      router.back();
    }
    else {
      Alert.alert("Transaction", res.msg);
    }

  }


  const onDelete = async () => {
    if (!oldTransaction?.id) {
      Alert.alert("Wallet", "Please select a wallet to delete")
      return;
    }

    setLoading(true);
    const res = await deleteTransaction(oldTransaction.id,oldTransaction.walletId);
    setLoading(false);
    console.log(res);
    if (res.success) {
      router.back();
    }
    else {
      Alert.alert("Transaction", res.msg);
    }

  }



  const showDeleteAlert = () => {
    Alert.alert("Confirm", "AreYou sure want to delete this?\n this could delete all transaction in this",
      [
        {
          text: "Cancel",
          onPress: () => { console.log("cancel Delete") },
          style: "cancel"
        },
        {
          text: "Delete",
          onPress: () => {
            onDelete();
          },
          style: "destructive"
        }
      ]
    )
  }


  const [activeField, setActiveField] = useState<string | null>(null);




  return (
    <ModalWrapper>
      <View style={styles.container}>
        <Header
          title={oldTransaction.id ? "Update Transaction" : "New Transaction"}
          headerLeft={() => <BackButton />}
          headerStyle={{ backgroundColor: colors.neutral800 }}
          headerTitleStyle={{ color: colors.white, fontSize: scale(24), fontWeight: '600' }}
          headerTitleAlign="center"
          headerTitleContainerStyle={{ justifyContent: 'flex-start', paddingTop: 0 }}

        />


        {/* form*/}

        {/*Types */}
        <ScrollView contentContainerStyle={styles.form}>

          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>
              Type
            </Typo>
            <Dropdown
              style={[styles.dropdownContainer, activeField == "type" && { borderColor: colors.primary }]}
              activeColor={colors.neutral700}
              placeholderStyle={styles.dropdownPlaceholder}
              selectedTextStyle={styles.dropdownSelectedText}
              iconStyle={styles.dropdownIcon}
              data={transactionTypes}
              maxHeight={300}
              labelField="label"
              valueField="value"
              itemTextStyle={styles.dropdownItemText}
              itemContainerStyle={styles.dropdownItemContainer}
              containerStyle={styles.dropdownListContainer}
              placeholder={activeField != "type" ? 'Select Type' : '...'}
              searchPlaceholder="Search..."
              value={transaction.type}
              onFocus={() => setActiveField("type")}
              onBlur={() => setActiveField(null)}
              onChange={item => {
                setTransaction({ ...transaction, type: item.value });
                setActiveField(null);
              }}
            />
          </View>

          {/* wallet */}

          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>
              Wallet
            </Typo>
            <Dropdown
              style={[styles.dropdownContainer, activeField == "wallet" && { borderColor: colors.primary }]}
              activeColor={colors.neutral700}
              placeholderStyle={styles.dropdownPlaceholder}
              selectedTextStyle={styles.dropdownSelectedText}
              iconStyle={styles.dropdownIcon}
              data={(wallets || []).map(wallet => (
                {
                  label: `${wallet?.name}  ($${wallet?.amount})`,
                  value: wallet?.id
                }
              ))}
              maxHeight={300}
              labelField="label"
              valueField="value"
              itemTextStyle={styles.dropdownItemText}
              itemContainerStyle={styles.dropdownItemContainer}
              containerStyle={styles.dropdownListContainer}
              placeholder={activeField != "wallet" ? 'Select Wallet' : '...'}
              searchPlaceholder="Search..."
              value={transaction.walletId}
              onFocus={() => setActiveField("wallet")}
              onBlur={() => setActiveField(null)}
              onChange={item => {
                setTransaction({ ...transaction, walletId: item.value });
                setActiveField(null);
              }}
            />
          </View>


          {/*Expense categories */}


          {
            transaction.type === "expense" && (
              <View style={styles.inputContainer}>
                <Typo color={colors.neutral200}>
                  Expense categories
                </Typo>
                <Dropdown
                  style={[styles.dropdownContainer, activeField == "category" && { borderColor: colors.primary }]}
                  activeColor={colors.neutral700}
                  placeholderStyle={styles.dropdownPlaceholder}
                  selectedTextStyle={styles.dropdownSelectedText}
                  iconStyle={styles.dropdownIcon}
                  data={Object.values(expenseCategories)}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  itemTextStyle={styles.dropdownItemText}
                  itemContainerStyle={styles.dropdownItemContainer}
                  containerStyle={styles.dropdownListContainer}
                  placeholder={activeField != "category" ? 'Select Categories' : '...'}
                  searchPlaceholder="Search..."
                  value={transaction.category}
                  onFocus={() => setActiveField("category")}
                  onBlur={() => setActiveField(null)}
                  onChange={item => {
                    setTransaction({ ...transaction, category: item.value });
                    setActiveField(null);
                  }}
                />
              </View>
            )

          }

          {/* Date */}

          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>
              Date
            </Typo>
            {
              !showDatePicker && (
                <Pressable
                  style={styles.dateInput}
                  onPress={() => setShowDatePicker(true)}>
                  <Typo>
                    {(transaction.date as Date).toLocaleDateString()}
                  </Typo>

                </Pressable>
              )
            }
            {
              showDatePicker && (
                <View style={Platform.OS === "android" && styles.iosDatePicker}>

                  <DateTimePicker

                    themeVariant='dark'
                    value={transaction.date as Date}
                    textColor={colors.white}
                    mode='date'
                    display='spinner'
                    onChange={onDateChange} />

                </View>
              )
            }

          </View>

          {/* amount */}

          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>
              Amount
            </Typo>
            <ToInput
              keyboardType="numeric"
              value={transaction.amount.toString()}
              onChangeText={value => setTransaction({ ...transaction, amount: Number(value.replace(/[^0-9]/g, '')) })}
            />
          </View>


          {/*description */}


          <View style={styles.inputContainer}>
            <View style={styles.flexRow}>
              <Typo color={colors.neutral200}>
                Description
              </Typo>
              <Typo color={colors.neutral500} size={14}>
                (optional)
              </Typo>
            </View>
            <ToInput
              multiline
              containerStyle={
                {
                  height: verticalScale(120),
                  flexDirection: "row",
                  paddingVertical: 15,
                  alignItems: "flex-start"
                }

              }
              value={transaction.description}
              onChangeText={value => setTransaction({ ...transaction, description: value })}

            />
          </View>






          {/*walletIcon */}

          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>
              Wallet Icon
            </Typo>
            <ImageUpload onClear={() => { setTransaction({ ...transaction, image: null }) }}
              file={transaction.image} onSelect={value => { setTransaction({ ...transaction, image: value }) }} placeholder="Upload Image" />
          </View>


        </ScrollView>


      </View>

      {/* footer */}

      <View style={styles.footer}>


        {
          oldTransaction.id && (
            <Btton
              style={{
                backgroundColor: colors.rose,
                paddingHorizontal: spacingX._15
              }}
              onPress={showDeleteAlert} loading={Loading} >
              <Icon.Trash
                color={colors.white}
                size={verticalScale(24)}
                weight="bold"
              />
            </Btton>
          )

        }




        <Btton onPress={onSubmit} loading={Loading} style={{ flex: 1 }}>
          <Typo color={colors.black} fontWeight={"700"}>
            {
              oldTransaction.id ? "Submit" : "Add Transaction"
            }
          </Typo>
        </Btton>
      </View>

    </ModalWrapper>
  )
}

export default TransactionModal

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacingX._20,
  },

  form: {
    paddingVertical: spacingY._15,
    paddingBottom: spacingY._40,
    gap: spacingY._20,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacingX._20,
    gap: scale(12),
    paddingTop: spacingY._15,
    borderTopWidth: 1,
    borderTopColor: colors.neutral700,
    marginBottom: spacingY._5,
  },

  inputContainer: {
    gap: spacingY._10,
  },


  iosDropDown: {
    flexDirection: "row",
    height: verticalScale(54),
    alignItems: "center",
    justifyContent: "space-between",
    fontSize: verticalScale(14),
    borderWidth: 1,
    color: colors.white,
    borderColor: colors.neutral300,
    borderRadius: radius._17,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._15,
  },

  androidDropDown: {
    height: verticalScale(54),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    fontSize: verticalScale(14),
    color: colors.white,
    borderColor: colors.neutral300,
    borderRadius: radius._17,
    borderCurve: "continuous",
    // paddingHorizontal: spacingX._15,
  },

  flexRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacingX._5,
  },

  dateInput: {
    flexDirection: "row",
    height: verticalScale(54),
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.neutral300,
    borderRadius: radius._17,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._15,
  },

  iosDatePicker: {
    // backgroundColor: "red",
  },

  datePickerButton: {
    backgroundColor: colors.neutral700,
    alignSelf: "flex-end",
    padding: spacingY._7,
    marginRight: spacingX._7,
    paddingHorizontal: spacingY._15,
    borderRadius: radius._10,
  },

  dropdownContainer: {
    height: verticalScale(54),
    borderWidth: 1,
    borderColor: colors.neutral300,
    paddingHorizontal: spacingX._15,
    borderRadius: radius._15,
    borderCurve: "continuous",
  },

  dropdownItemText: {
    color: colors.white,
  },

  dropdownSelectedText: {
    color: colors.white,
    fontSize: verticalScale(14),
  },

  dropdownListContainer: {
    backgroundColor: colors.neutral900,
    borderRadius: radius._15,
    borderCurve: "continuous",
    paddingVertical: spacingY._7,
    top: 5,
    borderColor: colors.neutral500,

    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 15,
    elevation: 5,
  },

  dropdownPlaceholder: {
    color: colors.white,
  },

  dropdownItemContainer: {
    borderRadius: radius._15,
    marginHorizontal: spacingX._7,
  },

  dropdownIcon: {
    height: verticalScale(30),
    tintColor: colors.neutral300,
  },
})


