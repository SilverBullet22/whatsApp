import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/colors';
import { useContext } from 'react';
import { ThemeContext } from '../../context/themeContext';
import { Camera, CameraOff, Edit2, FileEdit, LucideCamera } from 'lucide-react-native';

export default function StatesScreen() {
  const {theme} = useContext(ThemeContext);
  const styles = createStyles(theme);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>States Screen</Text>
      <View style={styles.latBtnContainer}>
        <TouchableOpacity activeOpacity={0.8} style={[styles.flatButton, {backgroundColor:theme.whiteHoverColor, borderColor:theme.white+20, borderWidth:0.5}]}>
            <FileEdit color={"#f7f8f9"} size={22}/>
        </TouchableOpacity> 
        <TouchableOpacity activeOpacity={0.8} style={styles.flatButton}>
            <Camera color={"#f7f8f9"} size={22}/>
        </TouchableOpacity> 
      </View>
      
    </View>
  );
}

const createStyles = (theme)=> StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text:{
    color: "#fff",
  },
  latBtnContainer:{
    position:"absolute",
    bottom:25,
    end:20,
    gap:15
  },
  flatButton:{
    backgroundColor:theme.primary,
    padding:15,
    borderRadius:70,
  },
});
