import { ImageSource } from "react-native";

export interface ButtonImageType {
    onPress:()=>void,
    src:ImageSource,
}

export interface AppButtonProps{
    title:string,
    onPress:()=>void,
}