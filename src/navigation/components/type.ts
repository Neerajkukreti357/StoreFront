import { ImageSource } from 'react-native';

export interface TabItemProps {
  isFocused: boolean;
  Src: ImageSource;
  onPress: () => void;
}
