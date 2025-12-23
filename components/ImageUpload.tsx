import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import { Image } from 'expo-image';
import React from 'react'
import { ImageUploadProps } from '@/types'
import * as Icons from 'phosphor-react-native'
import { colors, radius } from '@/constants/theme'
import { scale, verticalScale } from '@/utils/styling'
import Typo from './Typo'
import { getfilepath } from '@/services/imageServices'
import * as ImagePicker from 'expo-image-picker';

const ImageUpload = (
  {
    file = null,
    onSelect,
    onClear,
    containerStyle,
    imageStyle,
    placeholder = "",

  }: ImageUploadProps

) => {
const pickImage=async()=>{
  let result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ['images'],
              allowsEditing: true,
              aspect: [4, 3],
              quality: 0.5,
          });
  
          console.log(result);
  
          if (!result.canceled) {
              onSelect(result.assets[0])
          }
    
}
  return (
    <View>
      {
        !file && (
          <TouchableOpacity 
          onPress={pickImage}
          style={[styles.inputContainer, containerStyle]}>
            <Icons.UploadSimpleIcon color={colors.neutral200} size={scale(24)} />
            {placeholder && <Typo size={15}>
              {placeholder}
            </Typo>}
          </TouchableOpacity>
        )
      }
      {
        file && (
          <View style={[styles.image, imageStyle && imageStyle]}>
            <Image
              source={getfilepath(file)}
              style={{ flex: 1 }}
              contentFit="cover"
              transition={100}
            />
            <TouchableOpacity
            onPress={onClear}
            style={styles.deleteIcon}
            >
            <Icons.TrashIcon color={colors.white} weight='fill' size={verticalScale(24)} />
            </TouchableOpacity>


          </View>
        )
      }
    </View>
  );
}

export default ImageUpload

const styles = StyleSheet.create({
  inputContainer: {
    height: verticalScale(54),
    backgroundColor: colors.neutral700,
    borderRadius: radius._12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: colors.neutral500,
    borderStyle: "dashed"
  },
  image: {
    height: scale(150),
    width: scale(150),
    borderRadius: radius._15,
    borderCurve:"continuous",
    overflow: "hidden",
   

  },
  deleteIcon: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: colors.neutral900,
    padding: 5,
    borderRadius: radius._12

  }
})