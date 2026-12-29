import { StyleSheet, TextInput, View } from 'react-native';
import { AppColors } from '../../theme/AppColors';
import { moderateScale } from 'react-native-size-matters';
import { ButtonImage } from '../buttons';
import { Images } from '../../theme/ImageConstant';
import { fonts } from '../../styles/font';

const SearchInputField = () => {
  return (
    <View style={style.inputContainer}>
      <ButtonImage onPress={() => {}} src={Images.Search} />
      <TextInput placeholder="Search..." style={style.inputField} placeholderTextColor={AppColors.placeHolderTextColor}/>
      <ButtonImage onPress={() => {}} src={Images.Filter} />
    </View>
  );
};
export default SearchInputField;

const style = StyleSheet.create({
  inputField: {
    backgroundColor: AppColors.buttonImage,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(2),
    borderRightWidth: 1,
    borderRightColor: AppColors.black,
    flex:3,
    fontFamily:fonts.family.regular,
    fontSize:fonts.size.sm
  },
  inputContainer: {
    padding: moderateScale(2),
    backgroundColor: AppColors.buttonImage,
    borderRadius: moderateScale(25),
    flexDirection:"row",
    alignItems:"center"
},
});
