import {  StyleSheet, View } from "react-native";
import { ButtonImage } from "../buttons";
import { Images } from "../../theme/ImageConstant";
import { moderateScale } from "react-native-size-matters";

const BottomTabHeader = () => {
    return (
        <View style={styles.headerContainer}>
            <ButtonImage onPress={()=>{
                console.log("run")
            }} src={Images.Menu1}/>
            <ButtonImage onPress={() => {}} src={Images.Notify}/>

        </View>
    )
}
export default BottomTabHeader;

const styles = StyleSheet.create({
    headerContainer:{
        width:"100%",
        flexDirection:"row",
        justifyContent:"space-between",
        paddingHorizontal:moderateScale(20),
        paddingVertical:moderateScale(4)

    }
})