import { useContext } from 'react';
import { ThemeContext } from '../../context/themeContext';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Pressable } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { ArrowLeft } from 'lucide-react-native';

export default function SettingsScreen({navigation}) {

  const {theme,toggleTheme, isDark} = useContext(ThemeContext)

  const styles = createStyles(theme)
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <TouchableOpacity activeOpacity={0.5} style={styles.userRow} onPress={()=>navigation.navigate("profile")}>
        <Image
          source={require("../../assets/Images/user1.jpg")}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>العابث الاخير</Text>
          <Text style={styles.userStatus}>Dreams Without Goals Are...</Text>
        </View>
        <View style={{flexDirection:"row", gap:10}}>
          <TouchableOpacity>
            <Ionicons name="qr-code-outline" size={24} color={theme.primary} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="add-circle-outline" size={24} color={theme.primary} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      {/* Options */}
      <Option icon="key-outline" title="Account" subtitle="Security notifications, change number" onPress={()=> console.log("Account")}/>
      <Option icon="lock-closed-outline" title="Privacy" subtitle="Block contacts, disappearing messages" onPress={()=>console.log("Privacy")}/>
      <Option icon="happy-outline" title="Avatar" subtitle="Create, edit, profile photo" onPress={()=>console.log("Avatar")}/>
      <Option icon="list-outline" title="Lists" subtitle="Manage people and groups" onPress={()=>console.log("Lists")}/>
      <Option icon="chatbubble-ellipses-outline" title="Chats" subtitle="Theme, wallpapers, chat history" onPress={()=>console.log("Chats")}/>
      <Option icon="notifications-outline" title="Notifications" subtitle="Message, group & call tones" onPress={()=>console.log("Notifications")}/>
      <Option icon="sync-outline" title="Storage and data" subtitle="Network usage, auto-download" onPress={()=>console.log("Storage and data")}/>
      <Option icon={isDark?"moon-outline":"sunny-outline"} title={isDark?"Dark Theme":"Light Theme"} subtitle="Change app Theme" onPress={toggleTheme}/>
      <Option icon="language-outline" title="App language" subtitle="Change app language" onPress={()=>console.log("App language")}/>
      <Option icon="accessibility-outline" title="Accessibility" subtitle="Increase contrast, animation" onPress={()=>console.log("Accessibility")}/>

    </ScrollView>
  );
    
  function Option({ icon, title, subtitle,onPress }) {
    return (
      <TouchableOpacity style={styles.optionRow} onPress={onPress}>
        <Ionicons name={icon} size={22} color={theme.white} />
        <View style={styles.optionInfo}>
          <Text style={styles.optionTitle}>{title}</Text>
          <Text style={styles.optionSubtitle}>{subtitle}</Text>
        </View>
      </TouchableOpacity>
    );
  }  
}



const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
  },

  userRow: {
    flexDirection: "row",
    alignItems: "center",
    height:90,
    alignItems:"center",
    justifyContent:"center",
    borderBottomWidth: 1,
    borderBottomColor: theme.whiteHoverColor,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 100,
  },
  userInfo: {
    flex: 1,
    marginLeft: 15,
  },
  userName: {
    color: theme.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  userStatus: {
    color: theme.gray,
    fontSize: 14,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.whiteHoverColor,
  },
  optionInfo: {
    marginLeft: 15,
  },
  optionTitle: {
    color: theme.white,
    fontSize: 16,
    fontWeight:500
  },
  optionSubtitle: {
    color: theme.gray,
    fontSize: 13,
  },
});