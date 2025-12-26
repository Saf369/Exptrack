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
import { UserDataType, WalletType } from '@/types'
import Btton from '@/components/Btton'
import { useAuth } from '@/contexts/AuthContext'
import { updateUser } from '@/services/userServices'
import { useLocalSearchParams, useRouter } from 'expo-router'
import ImageUpload from '@/components/ImageUpload'
import { createOrUpdateWallet } from '@/services/walletServices'
import { deleteWallet } from '@/services/walletServices'


const WalletModal = () => {

    const { user, updateUserData } = useAuth();

    const [wallet, setWallet] = useState<WalletType>({
        name: "",
        image: null
    })

    const [Loading, setLoading] = useState(false);
    const router = useRouter();



    const oldWallet: {
        id: string,
        name: string,
        image: string
    } = useLocalSearchParams();

    useEffect(() => {
        if (oldWallet) {
            setWallet({
                name: oldWallet.name,
                image: oldWallet.image
            })
        }
    }, [])



    const onSubmit = async () => {
        let { name, image } = wallet;
        if (!name.trim() || !image) {
            Alert.alert("User", "Please fill all the fields ")
            return;
        }


        const data: WalletType = {
            name,
            image,
            userId: user?.uid || "",
        };





        if (oldWallet.id) { data.id = oldWallet?.id }



        setLoading(true);
        const res = await createOrUpdateWallet(data);
        setLoading(false);
        console.log(res);
        if (res.success) {
            router.back();
        }
        else {
            Alert.alert("Wallet", res.msg);
        }

    }


    const onDelete = async () => {
        if (!oldWallet?.id) {
            Alert.alert("Wallet", "Please select a wallet to delete")
            return;
        }

        setLoading(true);
        const res = await deleteWallet(oldWallet.id);
        setLoading(false);
        console.log(res);
        if (res.success) {
            router.back();
        }
        else {
            Alert.alert("Wallet", res.msg);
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





    return (
        <ModalWrapper>
            <View style={styles.container}>
                <Header
                    title={oldWallet.id ? "Update Wallet" : "New Wallet"}
                    headerLeft={() => <BackButton />}
                    headerStyle={{ backgroundColor: colors.neutral800 }}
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
                            value={wallet.name}
                            onChangeText={value => { setWallet({ ...wallet, name: value }) }}
                        />
                    </View>


                    <View style={styles.inputContainer}>
                        <Typo color={colors.neutral200}>
                            Wallet Icon
                        </Typo>
                        <ImageUpload onClear={() => { setWallet({ ...wallet, image: null }) }}
                            file={wallet.image} onSelect={value => { setWallet({ ...wallet, image: value }) }} placeholder="Upload Image" />
                    </View>


                </ScrollView>


            </View>

            {/* footer */}

            <View style={styles.footer}>


                {
                    oldWallet.id && (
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
                            oldWallet.id ? "Update Wallet" : "Add Wallet"
                        }
                    </Typo>
                </Btton>
            </View>

        </ModalWrapper>
    )
}

export default WalletModal

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "space-between",
        paddingHorizontal: spacingY._20,
        paddingVertical: spacingY._30,

    },

    // title: {
    //     color: colors.white,
    //     fontSize: scale(24),
    //     fontWeight: '600',
    //     textAlign: 'center',
    // },

    footer: {
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "center",
        paddingHorizontal: spacingX._20,
        gap: scale(12),
        paddingTop: spacingY._15,
        borderTopColor: colors.neutral700,
        marginBottom: spacingY._5,
        borderTopWidth: 1,
    },

    form: {
        gap: spacingY._30,
        marginTop: spacingY._15
    },


    avatarContainer: {
        position: "relative",

        alignSelf: "center",
    },


    avatar: {
        alignSelf: "center",
        backgroundColor: colors.neutral300,
        height: verticalScale(135),
        width: verticalScale(135),
        borderRadius: 200,
        borderWidth: 1,
        borderColor: colors.neutral500,
        // overflow: "hidden",
        // position: "relative",
    },

    editIcon: {
        position: "absolute",
        bottom: spacingY._5,
        right: spacingY._7,
        borderRadius: 100,
        backgroundColor: colors.neutral100,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 4,
        padding: spacingY._7,
    },


    inputContainer: {
        gap: spacingY._10
    }

})