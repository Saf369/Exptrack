import { ResponseType } from "@/types";
import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from "@/constants";
import axios from "axios";

export const CLOUDINARY_API_URL=`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

export const uploadFileToCloudinary= async(
    file: {uri?:string}| string,
     folderName:string
    ):Promise<ResponseType>=>{

        try {

            if(!file){
                return {success:true,data:null}
            }

            if (typeof file === 'string'){
                return{success:true,data:file}

            }

           if(file && file.uri){
            const formData=new FormData();
            formData.append('file',{
                uri:file?.uri,
                type:"image/jpeg",
                name:file?.uri.split('/').pop() || "profile.jpg"
            } as any);
            formData.append('upload_preset',CLOUDINARY_UPLOAD_PRESET);
            formData.append('folder',folderName);
            const response=await axios.post(CLOUDINARY_API_URL,formData,{
                headers:{
                    'Content-Type':'multipart/form-data'
                }
            })
            console.log(response?.data)
            return {success:true,data:response?.data?.secure_url}


           }
           return {success:false,data:""}


        } catch (error:any) {
            console.log("got error uploading the file",error)
            return {success:false,msg:error?.message || "Error uploading file"}
        }

}

export const getProfileImage = (file?: any) => {
    if (file && typeof file === 'string')return file;
    if(file &&  typeof file === 'object' && 'uri' in file){
        return file.uri;
    }
    return require('../assets/images/defaultAvatar.png')
}
export const getfilepath = (file?: any) => {
    if (file && typeof file === 'string')return file;
    if(file &&  typeof file === 'object' && 'uri' in file){
        return file.uri;
    }
    return null;
}

