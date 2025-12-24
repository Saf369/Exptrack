import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Typo from './Typo'
import { scale, verticalScale } from '@/utils/styling'
import { colors, spacingX, spacingY } from '@/constants/theme'
import { ImageBackground } from 'react-native'
import * as Icons from 'phosphor-react-native'

const HomeCard = () => {
    return (
        <ImageBackground
            source={require("../assets/images/card.png")}
            resizeMode="stretch"
            style={styles.bgImage}>

            <View style={styles.container}>
                <View>
                    { /* total balance */}
                    <View style={styles.totalBalanceRow}>
                        <Typo size={17} fontWeight={'500'} color={colors.neutral800}>Total Balance</Typo>
                        <Icons.DotsThreeOutlineIcon
                            size={verticalScale(23)}
                            color={colors.black}
                            weight="fill"
                        />
                    </View>
                    <Typo color={colors.black} size={30} fontWeight={'bold'}>
                         $5,444
                    </Typo>
                </View>

                { /* total expense and income */}
                <View style={styles.stats}>
                    {/* income */}
                    <View style={{gap: verticalScale(5)}}>
                       <View style={styles.incomeExpense}>
                        <View style={styles.statsIcon}>
                            <Icons.ArrowDownIcon 
                            color={colors.black}
                            size={verticalScale(15)}
                            weight="bold"/>

                        </View>
                        <Typo size={16} fontWeight={'500'} color={colors.neutral700}>Income</Typo>
                        

                       </View>
                       <View style={{alignSelf: "center"}}>
                        <Typo size={17} fontWeight={'600'} color={colors.green}>$2453</Typo>
                       </View>
                    </View>
                     {/* expense */}
                    <View style={{gap: verticalScale(5)}}>
                       <View style={styles.incomeExpense}>
                        <View style={styles.statsIcon}>
                            <Icons.ArrowUpIcon 
                            color={colors.black}
                            size={verticalScale(15)}
                            weight="bold"/>

                        </View>
                        <Typo size={16} fontWeight={'500'} color={colors.neutral700}>Expense</Typo>
                        

                       </View>
                       <View style={{alignSelf: "center"}}>
                        <Typo size={17} fontWeight={'600'} color={colors.rose}>$2453</Typo>
                       </View>
                    </View>
                </View>

            </View>


        </ImageBackground>
    )
}

export default HomeCard

const styles = StyleSheet.create({
    bgImage: {
        height: scale(210),
        width: "100%",
    },

    container: {
        padding: spacingX._20,
        paddingHorizontal: scale(23),
        height: "87%",
        width: "100%",
        justifyContent: "space-between",
    },

    totalBalanceRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: spacingY._5,
    },

    stats: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },




    statsIcon: {
        backgroundColor: colors.neutral350,
        padding: spacingY._5,
        borderRadius: 50,
    },
    incomeExpense: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacingY._7,
    },


})