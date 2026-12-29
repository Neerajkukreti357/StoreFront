import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale } from 'react-native-size-matters';
import { SearchInputField } from '../../components/Fields';

const HomeScreen = () => {
  return (
    <SafeAreaView edges={['bottom']}
    style={styles.container}
    >
      <SearchInputField/>
    </SafeAreaView>
  );
};

export default HomeScreen;


const styles = StyleSheet.create({
  container:{
    padding:moderateScale(20)
  }
})