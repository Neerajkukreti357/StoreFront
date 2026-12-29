import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale } from 'react-native-size-matters';
import { SearchInputField } from '../../components/Fields';
import ImageSlider from '../../components/ImageSlider/ImageSlider';

const HomeScreen = () => {
  return (
    <SafeAreaView edges={['bottom']}
    style={styles.container}
    >
      <SearchInputField/>
      <ImageSlider/>
    </SafeAreaView>
  );
};

export default HomeScreen;


const styles = StyleSheet.create({
  container:{
    padding:moderateScale(20),
    gap:moderateScale(15)
  }
})