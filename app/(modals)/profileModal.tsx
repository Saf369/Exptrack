import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { colors, spacingX, spacingY } from '@/constants/theme'
import { scale, verticalScale } from '@/utils/styling'
import ScreenWrapper from '@/components/ScreenWrapper'
import ModalWrapper from '@/components/ModalWrapper'
import { Header } from '@react-navigation/elements'
import BackButton from '@/components/BackButton'
import { Image } from 'expo-image'
import { getProfileImage } from '@/services/imageServices'
import * as Icon from 'phosphor-react-native'
import Typo from '@/components/Typo'
import ToInput from '@/components/ToInput'
import { UserDataType } from '@/types'

const ProfileModal = () => {

    const [userData,setUserData]=useState<UserDataType>({
        name:"",
        image:null
    })

    return (
        <ModalWrapper>
            <View style={styles.container}>
                <Header
                    title="Update Profile"
                    headerLeft={() => <BackButton />}
                    headerStyle={{ backgroundColor: colors.neutral800 }}
                    headerTitleStyle={{ color: colors.white, fontSize: scale(24), fontWeight: '600' }}
                    headerTitleAlign="center"
                    headerTitleContainerStyle={{ justifyContent: 'flex-start', paddingTop: 0 }}

                />


                {/* form*/}
                <ScrollView contentContainerStyle={styles.form}>


                    <View style={styles.avatarContainer}>
                        <Image style={styles.avatar} 
                        source={getProfileImage(userData.image)}
                        contentFit="cover"
                        transition={100}
                         />
                        <TouchableOpacity style={styles.editIcon}>
                          <Icon.Pencil
                          size={verticalScale(20)}
                          color={colors.neutral800}/>
                        </TouchableOpacity>

                    </View>

                    <View style={styles.inputContainer}>
                       <Typo color={colors.neutral200}>
                        Name
                       </Typo>
                       <ToInput 
                       placeholder="Enter your name"
                       value={userData.name}
                       onChangeText={value=>{setUserData({...userData,name:value})}}
                       />
                    </View>


                </ScrollView>


            </View>

            {/* footer */}

            <View style={styles.footer}>

            </View>
        </ModalWrapper>
    )
}

export default ProfileModal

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