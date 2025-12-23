import { firestore } from "@/config/firebase";
import { UserDataType, ResponseType } from "@/types";
import { doc, updateDoc } from "firebase/firestore";
import { uploadFileToCloudinary } from "./imageServices";

export const updateUser = async (
    uid: string,
    updatedData: UserDataType
): Promise<ResponseType> => {
    try {
        if (updatedData.image && updatedData?.image?.uri){
            const res=await uploadFileToCloudinary(updatedData?.image,"users");
            if (!res.success){
                return {success:false,msg:"Error uploading image"};
            }
            updatedData.image=res.data;
        }
        const userRef=doc(firestore,"users",uid);
        await updateDoc(userRef,updatedData);

        return { success: true, msg: "User updated successfully" };
    } catch (error: any) {
        console.log('error updating user', error)
        return { success: false, msg: error?.message || "Error updating user" };

    }
};