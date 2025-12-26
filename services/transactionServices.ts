import { firestore } from "@/config/firebase";
import { ResponseType, TransactionType, WalletType } from "@/types";
import { collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, setDoc, Timestamp, updateDoc, where } from "firebase/firestore";
import { uploadFileToCloudinary } from "./imageServices";
import { createOrUpdateWallet } from "./walletServices";
import { getLast12Months, getLast7Days, getYearsRange } from "@/utils/common";
import { transactionTypes } from "@/constants/data";
import { scale } from "@/utils/styling";
import { colors } from "@/constants/theme";


export const createOrUpdateTransaction = async (transactionData: Partial<TransactionType>): Promise<ResponseType> => {
    try {

        const { id, type, amount, category, description, date, image, walletId } = transactionData;


        if (!type || !amount || !date || !walletId || (type == 'expense' && !category)) {
            return { success: false, msg: "Please fill all the fields" }
        }

        if (id) {
            const oldTransactionSnapshot = await getDoc(doc(firestore, "transactions", id));
            const oldTransactionData = oldTransactionSnapshot.data() as TransactionType;
            const shouldReverOriginal = oldTransactionData.type !== type ||
                oldTransactionData.amount !== amount ||
                oldTransactionData.walletId !== walletId;

            if (shouldReverOriginal) {

                let res = await revertAndUpdateWallet(oldTransactionData,
                    Number(amount)!, type, walletId!,);
                if (!res.success) {
                    return res;
                }
            }
        }












        else {
            let res = await updateWalletForNewTransaction(walletId!, Number(amount)!, type);
            if (!res.success) {
                return res;
            }
        }



        if (image) {
            const res = await uploadFileToCloudinary(image, "transactions");
            if (!res.success) {
                return { success: false, msg: "Error uploading image" };
            }
            transactionData.image = res.data;
        }

        const transactionRef = id ? doc(firestore, "transactions", id)
            : doc(collection(firestore, "transactions"));

        await setDoc(transactionRef, transactionData, { merge: true });

        return { success: true, data: { ...transactionData, id: transactionRef.id } }
    } catch (error: any) {
        console.log("error creating or updating transaction", error);
        return { success: false, msg: error?.message }
    }

}

const updateWalletForNewTransaction = async (walletId: string, amount: number, type: string) => {
    try {

        const walletRef = doc(firestore, "wallets", walletId);
        const walletSnapshot = await getDoc(walletRef);

        if (!walletSnapshot.exists()) {
            console.log("Wallet not found");
            return { success: false, msg: "Wallet not found" }
        }

        const walletData = walletSnapshot.data();

        if (type === "expense" && walletData.amount! - amount < 0) {
            console.log("Insufficient balance");
            return { success: false, msg: "Insufficient balance" }
        }

        const updatedType = type === "income" ? "totalIncome" : "totalExpenses";
        const updatedWalletAmount = type === "income" ? Number(walletData.amount!) + Number(amount) : Number(walletData.amount!) - Number(amount);
        const updatedTotal = type === "income" ? Number(walletData.totalIncome!) + Number(amount) : Number(walletData.totalExpenses!) + Number(amount);

        await updateDoc(walletRef, {
            amount: updatedWalletAmount,
            [updatedType]: updatedTotal
        })

        return { success: true, msg: "Wallet updated successfully" }
    } catch (error: any) {
        console.log("error updating wallet for new transaction", error);
        return { success: false, msg: error?.message }
    }
}


const revertAndUpdateWallet = async (
    oldTransactionData: TransactionType,
    newTransactionAmount: number,
    newTransactionType: string,
    newwalletId: string
) => {
    try {

        const originalWalletSnapshot = await getDoc(
            doc(firestore, "wallets", oldTransactionData.walletId!)
        );

        const originalWalletData = originalWalletSnapshot.data() as WalletType;

        let newWalletSnapshot = await getDoc(
            doc(firestore, "wallets", newwalletId)
        );

        let newWallet = newWalletSnapshot.data() as WalletType;

        const revertType = oldTransactionData.type === "income" ? "totalIncome" : "totalExpenses";

        const revertIncomeExpense: number = oldTransactionData.type === "income" ?
            -Number(oldTransactionData.amount!) :
            Number(oldTransactionData.amount!);

        const revertWalletAmount = Number(originalWalletData.amount!) + revertIncomeExpense;

        const revertIncomeExpenseAmount = Number(originalWalletData[revertType!]) - Number(oldTransactionData.amount!);

        //if a user tries to convert from income to expense bt he doesent have enough balance
        if (newTransactionType === "expense" && revertWalletAmount < Number(newTransactionAmount)) {
            return { success: false, msg: "Insufficient balance" }
        }
        //if a user tries to add expense from a wallet which doesent have sufficient balance
        if (newTransactionType === "expense" && newWallet.amount! < Number(newTransactionAmount)) {
            return { success: false, msg: "Insufficient balance" }
        }

        await createOrUpdateWallet(
            {
                id: oldTransactionData.walletId!,
                amount: revertWalletAmount,
                [revertType]: revertIncomeExpenseAmount
            });

        //////////////////////////////////////////////////////////////////////////////////////////////////////////


        // refetch the same wallet

        newWalletSnapshot = await getDoc(
            doc(firestore, "wallets", newwalletId)
        );
        newWallet = newWalletSnapshot.data() as WalletType;

        const updateType = newTransactionType === "income" ? "totalIncome" : "totalExpenses";

        const updatedTransactionAmount = newTransactionType === "income" ?
            newTransactionAmount : -newTransactionAmount;
        const totalChange = newTransactionAmount;

        const newWalletAmount =
            Number(newWallet.amount!) + updatedTransactionAmount;

        const newIncomeExpenseAmount =
            Number(newWallet[updateType!]) + totalChange;

        await createOrUpdateWallet(
            {
                id: newwalletId,
                amount: newWalletAmount,
                [updateType]: newIncomeExpenseAmount
            }
        )









        return { success: true, msg: "Wallet updated successfully" }
    } catch (error: any) {
        console.log("error updating wallet for new transaction", error);
        return { success: false, msg: error?.message }
    }
}

///////////////////////////////////////////////////////////////////////////////////////////
//delete element

export const deleteTransaction = async (
    transactionId: string,
    walletId: string,) => {
    try {


        const TransactionRef = doc(firestore, "transactions", transactionId);
        const transactionSnapshot = await getDoc(TransactionRef);
        if (!transactionSnapshot.exists()) {
            return { success: false, msg: "Transaction not found" }
        }

        const transactionData = transactionSnapshot.data() as TransactionType;

        const TransactionType = transactionData.type;
        const TransactionAmount = Number(transactionData.amount!);

        ///fetching wallet  to update amount

        const newWalletSnapshot = await getDoc(
            doc(firestore, "wallets", walletId)
        );
        const WalletData = newWalletSnapshot.data() as WalletType;

        ////check fields to be updated based on transaction type

        const updateType = TransactionType === "income" ? "totalIncome" : "totalExpenses";

        const newWalletAmount = WalletData.amount! - (
            TransactionType === "income" ?
                TransactionAmount : -TransactionAmount);

        const newIncomeExpenseAmount = WalletData[updateType]! - TransactionAmount;

        ////if its expense go below zero
        if (TransactionType === "expense" && newWalletAmount < 0) {
            return { success: false, msg: "You cannot delete this transaction" }
        }

        await createOrUpdateWallet({
            id: walletId,
            amount: newWalletAmount,
            [updateType]: newIncomeExpenseAmount
        })

        await deleteDoc(TransactionRef)






        return { success: true, msg: "Transaction deleted successfully" }
    } catch (error: any) {
        console.log("error deleting transaction", error);
        return { success: false, msg: error?.message }
    }
}

export const fetchWeeklyStats = async (
    uid: string
): Promise<ResponseType> => {
    try {
        const db = firestore;
        const today = new Date();
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(today.getDate() - 7);
        const transactionQuery = query(
            collection(db, "transactions"),
            where("date", ">=", Timestamp.fromDate(sevenDaysAgo)),
            where("date", "<=", Timestamp.fromDate(today)),
            orderBy("date", "desc"),
            where("userId", "==", uid));

        const querySnapshot = await getDocs(transactionQuery);
        const weeklyData = getLast7Days();
        const transactions: TransactionType[] = [];

        ///////////////////////////////////////////////////////////////////

        // maping each transaction in a day

        querySnapshot.forEach(doc => {
            const transaction = doc.data() as TransactionType;
            transaction.id = doc.id;
            transactions.push(transaction);

            const transactionDate = (transaction.date as Timestamp)
                .toDate()
                .toISOString()
                .split("T")[0];
            console.log(transactionDate);

            const dayData = weeklyData.find((data) => data.date === transactionDate);
            if (dayData) {
                if (transaction.type === "income") {
                    dayData.income += Number(transaction.amount);
                }
                else {
                    dayData.expense += Number(transaction.amount);
                }
            }
        })
        const stats = weeklyData.flatMap((day) => [
            {
                value: day.income,
                spacing: scale(4),
                labelWidth: scale(30),
                label: day.day,
                frontColor: colors.primary
            },

            { value: day.expense, frontColor: colors.rose },

        ]);

        return { success: true, msg: "Weekly stats fetched successfully", data: { stats, transactions } }









        return { success: true, msg: "Weekly stats fetched successfully" }
    } catch (error: any) {
        console.log("error deleting weekly stats", error);
        return { success: false, msg: error?.message }
    }
}


export const fetchMonthlyStats = async (
    uid: string
): Promise<ResponseType> => {
    try {
        const db = firestore;
        const today = new Date();
        const twelveMonthsAgo = new Date();
        twelveMonthsAgo.setDate(today.getDate() - 12);
        const transactionQuery = query(
            collection(db, "transactions"),
            where("date", ">=", Timestamp.fromDate(twelveMonthsAgo)),
            where("date", "<=", Timestamp.fromDate(today)),
            orderBy("date", "desc"),
            where("userId", "==", uid));

        const querySnapshot = await getDocs(transactionQuery);
        const monthlyData = getLast12Months();
        const transactions: TransactionType[] = [];

        ///////////////////////////////////////////////////////////////////

        // maping each transaction in a day

        querySnapshot.forEach(doc => {
            const transaction = doc.data() as TransactionType;
            transaction.id = doc.id;
            transactions.push(transaction);

            const transactionDate = (transaction.date as Timestamp)
                .toDate();
            const monthName = transactionDate.toLocaleString("default",
                { month: "short" });
            console.log(transactionDate);

            const shortYear = transactionDate.getFullYear()
                .toString()
                .slice(-2);

            const monthData = monthlyData.find((monthData) => monthData.month ===
             `${monthName} ${shortYear}`);
            if (monthData) {
                if (transaction.type === "income") {
                    monthData.income += Number(transaction.amount);
                }
                else {
                    monthData.expense += Number(transaction.amount);
                }
            }
        })
        const stats = monthlyData.flatMap((month) => [
            {
                value: month.income,
                spacing: scale(4),
                labelWidth: scale(30),
                label: month.month,
                frontColor: colors.primary
            },

            { value: month.expense, frontColor: colors.rose },

        ]);

        return { success: true, msg: "monthly stats fetched successfully", data: { stats, transactions } }









        return { success: true, msg: "monthly stats fetched successfully", data: { stats, transactions } }
    } catch (error: any) {
        console.log("error deleting monthly stats", error);
        return { success: false, msg: error?.message }
    }
}


export const fetchYearlyStats = async (
    uid: string
): Promise<ResponseType> => {
    try {
        const db = firestore;
      
        const transactionQuery = query(
            collection(db, "transactions"), 
            orderBy("date", "desc"),
            where("userId", "==", uid));

        const querySnapshot = await getDocs(transactionQuery);
        const transactions: TransactionType[] = [];

        const firstTransaction=querySnapshot.docs.reduce((earliest,doc)=>{
            const transactionDate=doc.data().date.toDate();
            return transactionDate < earliest ? transactionDate : earliest;
        },new Date())

        const firstyear=firstTransaction.getFullYear();
        const currentyear=new Date().getFullYear();

        const yearlyData=getYearsRange(firstyear,currentyear);

        ///////////////////////////////////////////////////////////////////

        // maping each transaction in a day

        querySnapshot.forEach(doc => {
            const transaction = doc.data() as TransactionType;
            transaction.id = doc.id;
            transactions.push(transaction);

            const transactionYear = (transaction.date as Timestamp)
                .toDate().getFullYear();
            

            const yearData = yearlyData.find((item:any) => item.year ===
             transactionYear.toString());
            if (yearData) {
                if (transaction.type === "income") {
                    yearData.income += Number(transaction.amount);
                }
                else {
                    yearData.expense += Number(transaction.amount);
                }
            }
        })
        const stats = yearlyData.flatMap((year:any) => [
            {
                value: year.income,
                spacing: scale(4),
                labelWidth: scale(30),
                label: year.year,
                frontColor: colors.primary
            },

            { value: year.expense, frontColor: colors.rose },

        ]);

        return { success: true, msg: "Yearly stats fetched successfully", data: { stats, transactions } }









        return { success: true, msg: "Yearly stats fetched successfully" }
    } catch (error: any) {
        console.log("error deleting yearly stats", error);
        return { success: false, msg: error?.message }
    }
}