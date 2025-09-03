import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Camera, MessageSquarePlus, MoreVertical, Plus, Search } from 'lucide-react-native';
import { useContext, useEffect, useState } from 'react';
import { chats } from '../../constants/data';
import { ChatList } from '../../components/ChatList';
import { ThemeContext } from '../../context/themeContext';

export default function HomeScreen({navigation}) {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [filteredChats, setFilteredChats] = useState([]);

    const {theme} = useContext(ThemeContext)
    const styles = createStyles(theme)
    useEffect(() => {
      console.log(theme)
      filterChats();
    }, [chats, searchQuery, activeFilter]);
    
    const filterChats = () => {
    let result = [...chats];
    
    // Apply status filter
    if (activeFilter == 'UnReaded') {
      result = result.filter(chat => chat.isSeen === false);
    }
    
    // Apply search filter if there's a query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(chat => 
        chat.name.toLowerCase().includes(query)
      );
    }
    
    // Sort by delivery date (most urgent first)
    result.sort((a, b) => a.deliveryDate - b.deliveryDate);
    
    setFilteredChats(result);
  };
    const renderFilterTab = (label, value, count="") => (
      <TouchableOpacity
        style={[
          styles.filterTab,
          activeFilter === value && styles.activeFilterTab,
        ]}
        onPress={() => setActiveFilter(value)}
      >
        {label != "+"
        ? (<Text
          style={[
            styles.filterTabText,
            activeFilter === value && styles.activeFilterTabText,
          ]}
        >
          {label} {count}
        </Text>)
        : <Plus color={theme.white+80} size={16} /> }
      </TouchableOpacity>
    );


  return (
    <View style={styles.container}>       
      <ScrollView showsHorizontalScrollIndicator={false}>
        <View style={styles.searchInputContainer}>
          <Search style={styles.searchIcon} color={theme.gray} size={22}/>
          <TextInput 
            value={searchQuery}
            onChangeText={setSearchQuery} 
            style={styles.searchInput}  
            placeholder="Ask Meta AI or Search" 
            placeholderTextColor={theme.gray}
          />
        </View>

        <ScrollView style={styles.filtersContainer} showsHorizontalScrollIndicator={false} horizontal={true}>
          {renderFilterTab("All", "All")}
          {renderFilterTab("UnReaded", "UnReaded" ,20)}
          {renderFilterTab("Favouraties", "Favouraties",23)}
          {renderFilterTab("Groups", "Groups" ,10)}
          {renderFilterTab("Communities", "Communities" ,4)}
          {renderFilterTab("+", "Add")}

        </ScrollView>

        <View style={styles.chatListContainer}>
          {
            filteredChats?.map((chat)=>(
            
              <ChatList chat={chat} key={chat.id} onPress={()=>navigation.navigate("chatRoom")}/>
            ))
          }
        </View>

      <View style={styles.createdByContainer}>
          <Text style={styles.createdBy}>Created By</Text>
          <Text style={[styles.createdByName, {color:theme.primary}]}>Mohammed Nasser Ba Haretha</Text>
      </View>
      </ScrollView>

          
      <TouchableOpacity activeOpacity={0.8} style={styles.flatButton}>
        <MessageSquarePlus color={"#f7f8f9"} size={21}/>
      </TouchableOpacity>
    </View>
  );
}

const createStyles =(theme) => StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: theme.background,
  },
  // searh Input
  searchInputContainer:{
    marginInline:10,
    marginBottom:5,
    backgroundColor:theme.whiteHoverColor,
    flexDirection:"row",
    alignItems:"center",
    padding:5,
    borderRadius:30,
    position: "relative",
    borderColor:theme.gray+40,
    borderWidth:0.5
  },
  searchInput:{
    color:theme.white,
    flex:1,
    paddingStart:40,
    fontSize:15
  },
  searchIcon:{
    position: "absolute",
    zIndex:2,
    start:13
  },

  // Filter Tabs
  filtersContainer:{
    paddingBlock:10,
    height:"auto",
    marginInline:5

  },
  filterTab:{
    paddingInline:15,
    paddingBlock:7,
    backgroundColor:theme.whiteHoverColor,
    marginInline:5,
    borderRadius:20,
    borderColor: theme.gray+45,
    borderWidth:0.5

  },
  activeFilterTab:{
    backgroundColor:theme.primary+50,
    borderColor:theme.primary+60,

  },
  filterTabText:{
    color:theme.white+80,
    fontSize:13
  },
  activeFilterTabText:{
    color: theme.white+95,
    fontWeight:"bold"
  },


  // Chat List
  chatListContainer:{
    marginInline:10,
    marginBlock:10,
    gap:16
    
  },

  // Flating Button
  flatButton:{
    backgroundColor:theme.primary,
    position:"absolute",
    padding:15,
    borderRadius:70,
    bottom:25,
    end:20,
    shadowColor:"#000"
  },


  // Created By
  createdByContainer:{
    flexDirection:"column",
    alignItems:"center",
    borderTopWidth:1,
    marginInline:15,
    paddingBlock:5,
    borderColor: theme.white+40
  },
  createdBy:{
    color: theme.white+90,
    fontSize:13
  },
  createdByName:{
    color: theme.primary,
    fontWeight:"bold",
    fontSize:13
  }




});                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
