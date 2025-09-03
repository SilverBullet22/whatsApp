import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Edit, Edit2, Edit3, Info, Link2, Phone, User } from 'lucide-react-native';
import { useContext } from 'react';
import { ThemeContext } from '../context/themeContext';

export default function ProfileScreen() {
  const {theme}=useContext(ThemeContext)
  const styles = createStyles(theme)
  return (
    <View style={styles.container}>
      <View style={{alignItems:"center"}}>
          <View style={styles.imageContainer}>
            <Image          
              source={require("../assets/Images/user1.jpg")}
              style={styles.avatar} 
            />
            <TouchableOpacity style={styles.editProfileImageContainer}>
              <Edit size={22} color={theme.primary}/>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{marginInline:20, backgroundColor:"greem", gap:30}}>
          <View style={styles.row}>
            <View style={styles.nestedRow}>
              <User size={24} color={theme.gray} />
              <View style={{flex:1}}>
                <Text style={styles.title}>Name</Text>
                <Text style={styles.subTitle}>silverBullet</Text>
              </View>
            </View>
          <Edit3 size={18} color={theme.primary}/>
          </View>
          <View style={styles.row}>
            <View style={styles.nestedRow}>
              <Info size={24} color={theme.gray} />
              <View style={{flex:1}}>
                <Text style={styles.title}>About</Text>
                <Text style={styles.subTitle} numberOfLines={1}>Dreams Without Goals Are Just Dreams</Text>
              </View>
              <Edit3 size={18} color={theme.primary}/>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.nestedRow}>
              <Phone size={24} color={theme.gray} />
              <View style={{flex:1}}>
                <Text style={styles.title}>Phone</Text>
                <Text style={styles.subTitle}>+967 774 708 627</Text>
              </View>
            </View>
            <Edit3 size={18} color={theme.primary}/>
          </View>

          <View style={styles.row}>
            <View style={styles.nestedRow}>
              <Link2 size={24} color={theme.gray} />
              <View style={{flex:1}}>
                <Text style={styles.title}>Links</Text>
                <Text style={[styles.subTitle, {color:theme.primary}]}>Add Links</Text>
              </View>
            </View>
            <Edit3 size={18} color={theme.primary}/>
          </View>
        </View>
    </View>
  );
}

const createStyles = (theme)=> StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: theme.background,
    gap:30,
  },
  imageContainer:{
    alignItems:"center",
    position:"relative",
    marginBlock:15,
    width:150,
    height:150

  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 100,
  },
  editProfileImageContainer:{
    position:"absolute",
    bottom:3,
    end:3,
    borderRadius:50,
    backgroundColor:theme.background,
    padding:10
    
  },

  row:{
    flexDirection:"row",
    alignItems:"center",
    gap:15
  },
  title:{
    color:theme.white,
    fontSize:16,
    fontWeight:500
  },
  subTitle:{
    color:theme.gray,
  },
  nestedRow:{
    flex:1,
    gap:10,
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
  }

});
