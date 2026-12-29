import { Image, Pressable, StyleSheet } from "react-native";
import { ButtonImageType } from "./type";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { AppColors } from "../../theme/AppColors";

const ButtonImage = ({onPress,src}:ButtonImageType) => {
    return (
        <Pressable onPress={onPress} style={styles.container} hitSlop={10}>
            <Image source={src} style={styles.Image}/>
        </Pressable>
    )
}
export default ButtonImage;

const styles = StyleSheet.create({
    container:{
        padding:moderateScale(13),
        borderRadius:"100%",
        backgroundColor:AppColors.buttonImage
    },
    Image:{
        height:verticalScale(15),
        width:scale(15)
    }

})