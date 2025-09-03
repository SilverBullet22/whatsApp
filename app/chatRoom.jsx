import { ArrowLeft, Camera, File, Link, Mic, Mic2, MicVocal, MoreVertical, Phone, Send, Video } from 'lucide-react-native'
import React, { useContext, useState } from 'react'
import { Image, View,  Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, ImageBackground, FlatList} from 'react-native'
import { ThemeContext } from '../context/themeContext'
import { initialMessages } from '../constants/data'
import { Ionicons } from '@expo/vector-icons'
const ios = Platform.OS == "ios"
export default function ChatRoomScreen() {
    const [searchQuery, setSearchQuery] = useState("")
    const {theme, isDark} = useContext(ThemeContext)
    const styles = createStyle(theme)

    const [messages, setMessages] = useState(initialMessages);
  const [text, setText] = useState("");

  const renderMessage = ({ item }) => (
    <View
      style={[
        styles.message,
        item.sender === "me" ? styles.myMessage : styles.otherMessage,
      ]}
    >
      {/* عرض الرد إذا موجود */}
      {item.replyTo && (
        <View style={styles.replyBox}>
          <Text style={styles.replyText}>
            {messages.find((m) => m.id === item.replyTo)?.text}
          </Text>
        </View>
      )}

      {/* صورة */}
      {item.image && (
        <Image source={require("../assets/Images/user1.jpg")} style={styles.image} />
      )}

      {/* فيديو (رمز فقط كمثال) */}
      {item.video && (
        <View style={styles.videoBox}>
          <Ionicons name="play" size={40} color="white" />
        </View>
      )}

      {/* نص */}
      {item.text && <Text style={item.Sender == "me"? styles.mytext:styles.text}>{item.text}</Text>}

      {/* الوقت */}
      <Text style={styles.time}>{item.time}</Text>
    </View>
  );
  return (
    <KeyboardAvoidingView behavior={ios? "padding":"height"} style={styles.container}>
        <View style={styles.header}>
            <ArrowLeft size={22} color={theme.white}/>
            <Image style={styles.profileImage} source={require("../assets/Images/user1.jpg")}/>
            <View style={{flex:1}}>
                <Text style={styles.userName}>Mohammed</Text>
                <Text style={styles.status}>Online</Text>
            </View>
            <View style={{flexDirection:"row", gap:10}}>
                <Video size={21} color={theme.white}/>
                <Phone size={21} color={theme.white}/>
                <MoreVertical size={21} color={theme.white}/>
            </View>
        </View>

        <ImageBackground source={require("../assets/background1.png")} imageStyle={{resizeMode:"cover", opacity:isDark? 0.15:1}} style={{flex:1,}}>
        <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderMessage}
            inverted
            style={styles.messagesContainer}
        />

            <View style={styles.footer}>
                <View style={styles.inputContainer}>
                    <File style={{}} size={20} color={theme.white}/>
                    <TextInput 
                        onChangeText={(e)=> setSearchQuery(e)}
                        style={styles.inputStyle}
                        placeholder='Message'
                        placeholderTextColor={theme.white}
                    />
                    <Link style={{marginRight:10}} size={20} color={theme.white}/>
                    <Camera style={{}} size={20} color={theme.white}/>
                </View>
                <TouchableOpacity style={styles.sendBtn}>
                    {searchQuery? <Send size={20} color={theme.white}/>: <Mic size={20} color={theme.white}/>}
                </TouchableOpacity>

            </View>
        </ImageBackground>


    </KeyboardAvoidingView>
  )
}

const createStyle = (theme) => StyleSheet.create({
    container:{
        flex:1,
        paddingTop:30,

    },
    header:{
        flexDirection:"row",
        padding:15,
        alignItems:"center",
        gap:10
    },
    profileImage:{
        width:40,
        height:40,
        borderRadius:40
    },
    userName:{
        fontWeight:500,
        color:theme.white
    },
    status:{
        fontSize:13,
        fontWeight:500,
        color: theme.primary
    },


    messagesContainer:{
        flex:1,
        paddingInline:10
    },
    message: {
        marginVertical: 5,
        maxWidth: "80%",
        borderRadius: 10,
        padding: 3,
    },
    myMessage: {
        backgroundColor: theme.primary,
        alignSelf: "flex-end",
    },
    otherMessage: {
        backgroundColor: theme.darkGray,
        alignSelf: "flex-start",
    },
    text: { color:theme.white, fontSize: 16, paddingInline:6 },
    mytext:{
        color:'white', fontSize: 16, paddingInline:6
    },
    time: {
        fontSize: 11,
        color: "lightgray",
        alignSelf: "flex-end",
        marginTop: 4,
        paddingInline:6
    },
    image: {
        width: 220,
        height: 150,
        borderRadius:10,
        marginBottom: 5,
    },
    videoBox: {
        width: 220,
        height: 140,
        backgroundColor: "black",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 5,
    },
    replyBox: {
        backgroundColor: theme.white+10,
        padding: 8,
        borderRadius:7,
        borderLeftWidth: 3,
        borderLeftColor: "#25D366",
        marginBottom: 5,
    },
    replyText: { color: theme.white+80, fontSize: 12 },
    

    // Footer 
    footer:{
        flexDirection:"row",
        backgroundColor:"transparnt",
        padding:10,
        height:70,
        gap:7,
        marginBottom:15
    },
    inputContainer:{
        flexDirection:"row",
        position:"relative",
        flex:1,
        alignItems:"center",
        borderRadius:70,
        backgroundColor:theme.darkGray,
        paddingInline:15

    },
    inputStyle:{
        flex:1,
        color:theme.white,
        padding:10
    },
    sendBtn:{
        backgroundColor:theme.primary,
        height:50,
        width:50,
        borderRadius:100,
        alignItems:"center",
        justifyContent:"center"
    }

    
})
