import { Pressable, StyleSheet, Text } from 'react-native';
import { AppButtonProps } from './type';
import { AppColors } from '../../theme/AppColors';
import { moderateScale } from 'react-native-size-matters';
import { fonts } from '../../styles/font';

const AppButton = ({ title, onPress }: AppButtonProps) => {
  return (
    <Pressable onPress={onPress} style={style.buttonContainer}>
      <Text style={style.buttonText}>{title}</Text>
    </Pressable>
  );
};
export default AppButton;

const style = StyleSheet.create({
  buttonContainer: {
    width: '100%',
    backgroundColor: AppColors.simpleButtonColor,
    padding:moderateScale(6),
    borderRadius:moderateScale(25)
  },
  buttonText: {
    textAlign: 'center',
    color:AppColors.white,
    ...fonts.monoMedium.sm
  },
});
