import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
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
import Btton from '@/components/Btton'
import { useAuth } from '@/contexts/AuthContext'
import { updateUser } from '@/services/userServices'
import { useRouter } from 'expo-router'
import * as ImagePicker from 'expo-image-picker';


const ProfileModal = () => {

    const { user, updateUserData } = useAuth();

    const [userData, setUserData] = useState<UserDataType>({
        name: "",
        image: null
    })

    const [Loading, setLoading] = useState(false);
    const router = useRouter();



    useEffect(() => {
        if (user) {
            setUserData({
                name: user?.name || "",
                image: user?.image || null
            })
        }
    }, [user])


    const onPickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.5,
        });

        console.log(result);

        if (!result.canceled) {
            setUserData({
                ...userData,
                image: result.assets[0]
            })
        }
    }



    const onSubmit = async () => {
        let { name, image } = userData;
        if (!name.trim()) {
            Alert.alert("User", "Please fill all the fields ")
            return;
        }
        setLoading(true);
        const res = await updateUser(user?.uid || "", userData);
        setLoading(false);
        if (res.success) {
            updateUserData(user?.uid || "");
            router.back();
        }
        else {
            Alert.alert("User", res.msg);
        }

    }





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
                        <TouchableOpacity onPress={onPickImage} style={styles.editIcon}>
                            <Icon.Pencil
                                size={verticalScale(20)}
                                color={colors.neutral800} />
                        </TouchableOpacity>

                    </View>

                    <View style={styles.inputContainer}>
                        <Typo color={colors.neutral200}>
                            Name
                        </Typo>
                        <ToInput
                            placeholder="Enter your name"
                            value={userData.name}
                            onChangeText={value => { setUserData({ ...userData, name: value }) }}
                        />
                    </View>


                </ScrollView>


            </View>

            {/* footer */}

            <View style={styles.footer}>
                <Btton onPress={onSubmit} loading={Loading} style={{ flex: 1 }}>
                    <Typo color={colors.black} fontWeight={"700"}>
                        Update
                    </Typo>
                </Btton>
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