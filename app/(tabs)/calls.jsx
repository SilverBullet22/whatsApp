import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/colors';
import { Heart, MoreVertical, Phone, SearchCheck } from 'lucide-react-native';
import { useContext } from 'react';
import { ThemeContext } from '../../context/themeContext';

export default function CallsScreen() {
  const {theme}=useContext(ThemeContext)
  const styles = createStyles(theme)
  return (
    <View style={styles.container}>
        <View style={styles.addFav}>
          <Text style={styles.favText}>Favouritses</Text>
          <TouchableOpacity style={styles.addfavBtn}>
            <View style={styles.heartBtnCintained}>
              <Heart color={Colors.white} size={18}/>
            </View>
            <Text style={styles.label}>Add Favourite</Text>
          </TouchableOpacity>
        </View>


      <TouchableOpacity style={styles.flatButton}>
        <Phone color={"#f7f8f9"} size={22}/>
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (theme)=> StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  addFav:{
    marginInline:15,
  },
  favText:{
    color: theme.white,
    fontWeight:"bold",
    fontSize: 20,
  },

  addfavBtn:{
    flexDirection:"row",
    marginBlock:10,
    alignItems:"center",
    gap:10,
    marginBlock:10,
    backgroundColor: theme.whiteHoverColor,
    padding:10,
    borderRadius:8
  },
  heartBtnCintained:{
    backgroundColor: theme.primary,
    borderRadius:100,
    padding:8
  },

  label:{
    color:theme.white,
    fontWeight:500,
    fontSize:15
  },
  
  // Flating Button
  flatButton:{
    backgroundColor:theme.primary,
    position:"absolute",
    padding:15,
    borderRadius:70,
    bottom:25,
    end:20
  },



});
