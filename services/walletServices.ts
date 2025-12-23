import { ResponseType, WalletType } from "@/types";
import { uploadFileToCloudinary } from "./imageServices";
import { collection, deleteDoc, doc, setDoc } from "firebase/firestore";
import { firestore } from "@/config/firebase";

export const createOrUpdateWallet = async (
    walletData: Partial<WalletType>
):Promise<ResponseType> => {
    try {
        let walletToSave = {...walletData,}
        if (walletData.image ){
                    const res=await uploadFileToCloudinary(walletData?.image,"wallets");
                    if (!res.success){
                        return {success:false,msg:"Error uploading wallet icon"};
                    }
                    walletToSave.image=res.data;
                }
        if(!walletData?.id){
         walletToSave.amount=0;
         walletToSave.totalIncome=0;
         walletToSave.totalExpenses=0;
         walletToSave.created=new Date();

        }        

        const walletRef=walletData.id? doc(firestore,"wallets",walletData.id)
        :doc (collection(firestore,"wallets"))

        await setDoc(walletRef,walletToSave,{merge:true})//update only the data that is passed
        return {success:true,data:{...walletToSave,id:walletRef.id}}



    } catch (error : any) {
       console.log("error creating or updating the wallet",error)
       return {
        success:false,
        msg:"error creating or updating the wallet"
       } 
    }
    
}


   export const deleteWallet=async(id:string):Promise<ResponseType>=>{
    try {
        const walletRef=doc(firestore,"wallets",id)
        console.log("Wallet Ref",walletRef)
        await deleteDoc(walletRef)
        return {success:true,data:{id}}
    } catch (error : any) {
       console.log("error deleting the wallet",error)
       return {
        success:false,
        msg:"error deleting the wallet"
       } 
    }
   }