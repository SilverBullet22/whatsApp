import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import { theme } from '../constants/theme'
import { useContext } from 'react'
import { ThemeContext } from '../context/themeContext'

export function ChatList ({chat, onPress}) {
    const {theme} = useContext(ThemeContext)
    const styles = createStyles(theme)
  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.chatListBox} onPress={onPress}>
        <Image style={styles.image} source={chat.image} width={50} height={50}/>
        <View style={{flex:1, justifyContent:"center", gap:3}}>
            <View style={styles.flexRow}>
                <Text style={styles.name}>{chat.name}</Text>
                <Text style={chat.isSeen?styles.time:styles.isUnReaded}>9:34 pm</Text>
            </View>
            <View style={styles.flexRow}>
                <Text style={styles.lastMessage} numberOfLines={1}>{chat.lastMessage}</Text>
                {/* {chat?.unseenMessageCount &&  */}
                <View 
                    style={styles.circle}>
                        <Text style={styles.unSeenCircle}>{chat.unseenMessageCount}</Text>
                    </View>
                    {/* } */}
                
            </View>
        </View>
    </TouchableOpacity>
  )
}

const createStyles = (theme) => StyleSheet.create({
    chatListBox:{
        flexDirection:"row",
        gap:7,
        // backgroundColor:"red"
    },
    image:{
        borderRadius:50,
        objectFit:"cover"
    },
    flexRow:{
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between"
    },
    name:{
        color:theme.white,
        fontWeight:500,
        fontSize:15
    },
    lastMessage:{
        color:theme.gray,
        fontWeight:"500",
        maxWidth:'90%',
        
    },
    time:{
        color: theme.gray,
        fontSize:13
    },
    isUnReaded:{
        color: theme.primary,
        fontWeight:500,
        fontSize:13
    },

    circle:{
        backgroundColor:theme.primary,
        alignItems:"center",
        justifyContent:"center",
        paddingInline:3,
        borderRadius:100,
        minWidth:20,
        // MaxHeight:20,
        minHeight:20
    },
    unSeenCircle:{
        color: theme.background,
        fontSize: 12,
        fontWeight:"bold"
    }

})
