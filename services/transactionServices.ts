import { firestore } from "@/config/firebase";
import { ResponseType, TransactionType } from "@/types";
import { collection, doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { uploadFileToCloudinary } from "./imageServices";


export const createOrUpdateTransaction = async (transactionData: Partial<TransactionType>): Promise<ResponseType> => {
    try {

        const { id, type, amount, category, description, date, image, walletId } = transactionData;


        if (!type || !amount || !date || !walletId || (type == 'expense' && !category)) {
            return { success: false, msg: "Please fill all the fields" }
        }

        if (id) {
            //todo existing transaction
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

        const updatedType = type === "income" ? "totalIncome" : "totalExpense";
        const updatedWalletAmount = type === "income" ? Number(walletData.amount!) + Number(amount) : Number(walletData.amount!) - Number(amount);
        const updatedTotal = type === "income" ? Number(walletData.totalIncome!) + Number(amount) : Number(walletData.totalExpense!) - Number(amount);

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