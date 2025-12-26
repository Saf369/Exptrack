import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import ScreenWrapper from '@/components/ScreenWrapper'
import { colors, radius, spacingX, spacingY } from '@/constants/theme'
import { scale, verticalScale } from '@/utils/styling'
import Header from '@/components/Header'
import SegmentedControl from '@react-native-segmented-control/segmented-control';
import { BarChart, LineChart, PieChart, PopulationPyramid, RadarChart } from "react-native-gifted-charts";
import { useAuth } from '@/contexts/AuthContext'
import { fetchMonthlyStats, fetchWeeklyStats, fetchYearlyStats } from '@/services/transactionServices'
import Loading from '@/components/Loading'
import TransactionList from '@/components/TransactionList'

const barData = [
  { value: 800, spacing: scale(4), labelWidth: scale(30), label: 'Mon', frontColor: colors.primary },
  { value: 500, frontColor: colors.rose },

  { value: 1200, spacing: scale(4), labelWidth: scale(30), label: 'Tue', frontColor: colors.primary },
  { value: 700, frontColor: colors.rose },

  { value: 900, spacing: scale(4), labelWidth: scale(30), label: 'Wed', frontColor: colors.primary },
  { value: 600, frontColor: colors.rose },

  { value: 1500, spacing: scale(4), labelWidth: scale(30), label: 'Thu', frontColor: colors.primary },
  { value: 900, frontColor: colors.rose },

  { value: 1100, spacing: scale(4), labelWidth: scale(30), label: 'Fri', frontColor: colors.primary },
  { value: 800, frontColor: colors.rose },

  { value: 1700, spacing: scale(4), labelWidth: scale(30), label: 'Sat', frontColor: colors.primary },
  { value: 1200, frontColor: colors.rose },

  { value: 1400, spacing: scale(4), labelWidth: scale(30), label: 'Sun', frontColor: colors.primary },
  { value: 1000, frontColor: colors.rose },
];






const statistics = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [chartData, setChartData] = useState([]);
  const [chartLoading, setChartLoading] = useState(false);
  const { user } = useAuth();
  const[transaction,setTransaction]=useState([]);


  useEffect(() => {

    if (user?.uid) {
      if (activeIndex == 0) {
        getWeeklyStats();
      }

      if (activeIndex == 1) {
        getMonthlyStats();
      }

      if (activeIndex == 2) {
        getYearlyStats();
      }
    }

  }, [activeIndex, user])

  const getWeeklyStats = async () => {
    setChartLoading(true);
    const response = await fetchWeeklyStats(user?.uid as string);
    setChartLoading(false);
    if (response.success) {
      setChartData(response.data.stats);
      console.log("response true", response.data.stats);
      setTransaction(response.data.transactions);
    }
    else {
      console.log("response false", response);
      Alert.alert("Error", response.msg);
    }
  }



  const getMonthlyStats = async () => {
    setChartLoading(true);
    const response = await fetchMonthlyStats(user?.uid as string);
    setChartLoading(false);
    if (response.success) {
      setChartData(response.data.stats);
      console.log("response true", response.data.stats);
      setTransaction(response.data.transactions);
    }
    else {
      console.log("response false", response);
      Alert.alert("Error", response.msg);
    }

  }

  const getYearlyStats = async () => {
    setChartLoading(true);
    const response = await fetchYearlyStats(user?.uid as string);
    setChartLoading(false);
    if (response.success) {
      setChartData(response.data.stats);
      console.log("response true", response.data.stats);
      setTransaction(response.data.transactions);
    }
    else {
      console.log("response false", response);
      Alert.alert("Error", response.msg);
    }

  }

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <Header title='Statistics'
          />

        </View>
        <ScrollView contentContainerStyle={{
          gap: spacingY._10,
          paddingTop: spacingY._5,
          paddingBottom: verticalScale(100)
        }}
          showsVerticalScrollIndicator={false}
        >
          <SegmentedControl
            values={['Weekly', 'Monthly', 'Yearly',]}
            selectedIndex={activeIndex}
            onChange={(event) => {
              setActiveIndex(event.nativeEvent.selectedSegmentIndex)
            }}
            tintColor={colors.neutral200}
            backgroundColor={colors.neutral800}
            appearance='dark'
            activeFontStyle={styles.segmentFontStyle}
            style={styles.segmentStyle}
            fontStyle={{
              ...styles.segmentStyle,
              color: colors.white
            }}
          />
          <View style={styles.chartContainer}>
            {
              chartData.length > 0 ? (
                <BarChart
                  data={chartData}
                  barWidth={scale(12)}
                  spacing={[1, 2].includes(activeIndex) ? scale(25) : scale(16)}
                  roundedTop
                  roundedBottom
                  hideRules
                  yAxisLabelPrefix='$'
                  yAxisThickness={0}
                  xAxisThickness={0}
                  yAxisLabelWidth={[1, 2].includes(activeIndex) ? scale(38) : scale(35)}
                  yAxisTextStyle={{ color: colors.neutral350 }}
                  xAxisLabelTextStyle={{
                    color: colors.neutral350,
                    fontSize: verticalScale(12)
                  }}
                  noOfSections={3}
                  minHeight={5}
                  maxValue={200}
                // isAnimated={true}
                // animationDuration={1000}

                />
              ) : (
                <View style={styles.noChart} />
              )


            }

            {
              chartLoading && (
                <View style={styles.chartLoadingContainer} >
                <Loading/>
                </View>

              )
            }



          </View>
           
           {/*transaction list */}


          <View>
            <TransactionList
            title='Transactions'
            emptyListMessage='No transactions found'
            data={transaction}/>

          </View>



        </ScrollView>


      </View>
    </ScreenWrapper>
  )
}

export default statistics

const styles = StyleSheet.create({
  chartContainer: {
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  chartLoadingContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: radius._12,
    backgroundColor: "rgba(0,0,0, 0.6)",
  },

  header: {},

  noChart: {
    backgroundColor: "rgba(0,0,0, 0.6)",
    height: verticalScale(210),
  },


  searchIcon: {
    backgroundColor: colors.neutral700,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    height: verticalScale(35),
    width: verticalScale(35),
    borderCurve: "continuous",
  },

  segmentStyle: {
    height: scale(37),
  },

  segmentFontStyle: {

    fontSize: verticalScale(13),

    fontWeight: "bold",

    color: colors.black,

  },

  container: {
    paddingHorizontal: spacingX._20,
    paddingVertical: spacingY._5,
    gap: spacingY._10,
  },


})