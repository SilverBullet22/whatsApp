import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Camera, MessageCircleReply, MessageSquareTextIcon, MoreVertical, Search, SearchCheck, Settings, Users } from "lucide-react-native";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import HomeScreen from ".";
import StatesScreen from "./states";
import CallsScreen from "./calls";
import SettingsScreen from "./settings";
import { useContext } from "react";
import { ThemeContext } from "../../context/themeContext";

const Tab = createBottomTabNavigator()
export default function TabLayout() {
  const {theme, isDark} = useContext(ThemeContext)
  const styles = createStyles(theme, isDark)
  return (
      <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.white,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        headerShown:true,
        headerStyle:{

        },
        headerTitleStyle: styles.headerTitle,
        headerTitleAlign: "left",
        headerTitleStyle:{
              color: theme.white,
              fontSize:22,
              fontWeight:500,
              
        },
        headerRightContainerStyle:{
          paddingRight:15
        },
      }}
    >
      <Tab.Screen
        name="index"
        component={HomeScreen}
        options={{
          title: "WhatsApp",
          headerRight:()=>(
          <View style={styles.headerIconsContainer} >
            <TouchableOpacity>
              <Camera color={theme.white} size={22} />
            </TouchableOpacity>
            <TouchableOpacity>
              <MoreVertical color={theme.white} size={22} />
            </TouchableOpacity>
          </View>
          ),
          tabBarIcon: ({ color, focused }) => <View style={focused? styles.tabIconBackColor: {backgroundColor:"transparent"}}><MessageSquareTextIcon size={22} color={focused? "#e2fdc9ff":color} /></View>,
        }}
      />
      <Tab.Screen
        name="states"
        component={StatesScreen}
        options={{
          title: "Updates",
          headerRight:()=>(
          <View style={styles.headerIconsContainer} >
            <TouchableOpacity>
              <Search color={theme.white} size={20} />
            </TouchableOpacity>
            <TouchableOpacity>
              <MoreVertical color={theme.white} size={20} />
            </TouchableOpacity>
          </View>
          ),
          tabBarIcon: ({ color, focused }) => <View style={focused? styles.tabIconBackColor: {backgroundColor:"transparent"}}><MessageCircleReply size={22} color={focused? "#e2fdc9ff":color} /></View>,
        }}
      />
      <Tab.Screen
        name="calls"
        component={CallsScreen}
        options={{
          title: "Calls",
          headerRight:()=>(
          <View style={styles.headerIconsContainer} >
            <TouchableOpacity>
              <Search color={theme.white} size={20} />
            </TouchableOpacity>
            <TouchableOpacity>
              <MoreVertical color={theme.white} size={20} />
            </TouchableOpacity>
          </View>
          ),
          tabBarIcon: ({ color, focused }) => <View style={focused? styles.tabIconBackColor: {backgroundColor:"transparent"}}><Users size={22} color={focused? "#e2fdc9ff":color} /></View>,
        }}
      />
      <Tab.Screen
        name="settings"
        component={SettingsScreen}
        options={{
          title: "Settings",
          headerRight:()=>(
            <TouchableOpacity>
              <Search color={theme.white} size={20} />
            </TouchableOpacity>
          ),        
          tabBarIcon: ({ color, focused }) => <View style={focused? styles.tabIconBackColor: {backgroundColor:"transparent"}}><Settings size={22} color={focused? "#e2fdc9ff":color} /></View>,
        }}
      />
    </Tab.Navigator>
  
  );
}

const createStyles =(theme,isDark)=> StyleSheet.create({
  tabBar:{
    backgroundColor: theme.background,
    borderTopWidth: 0,
    height:75
  },
  tabIconBackColor:{
    backgroundColor: isDark? theme.primary+45: theme.primary,
    paddingBlock:4,
    paddingInline:15,
    borderRadius:509,
  },
  tabBarLabel: {
    fontFamily: "Almarai-Regular",
    fontSize: 13,
    marginBlock:5,
    fontWeight:"bold"
  },

  headerIconsContainer:{
    flexDirection:"row",
    gap:15
  },
});