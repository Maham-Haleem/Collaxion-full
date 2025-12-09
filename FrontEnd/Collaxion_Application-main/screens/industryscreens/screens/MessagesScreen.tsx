import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const MessagesScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [chats] = useState([
    { id: 1, name: "Internship Incharge", subtitle: "Riphah International University", time: "10:30 AM", msg: "We have approved the research grant proposal.", avatar: "https://ui-avatars.com/api/?name=RIU&background=193648&color=fff&size=256", unread: 2 },
    { id: 2, name: "Industry Liaison Incharge", subtitle: "Riphah International University", time: "Yesterday", msg: "When can we schedule the recruitment drive?", avatar: "https://ui-avatars.com/api/?name=ILI&background=2C5364&color=fff&size=256", unread: 0 },
  ]);

  return (
    <View style={styles.screenContainer}>
      <Header title="Messages" back={true} />
      <FlatList
        data={chats}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.chatListItem} onPress={() => navigation.navigate("ChatScreen", { contact: item })}>
            <Image source={{ uri: item.avatar }} style={styles.chatAvatar} />
            <View style={styles.chatContent}>
              <View style={styles.chatRow}>
                <Text style={styles.chatName}>{item.name}</Text>
                <Text style={styles.chatTime}>{item.time}</Text>
              </View>
              <Text style={styles.chatSubtitle}>{item.subtitle}</Text>
              <View style={styles.chatRow}>
                <Text style={[styles.chatMsg, item.unread > 0 && { fontWeight: 'bold', color: COLORS.text }]} numberOfLines={1}>{item.msg}</Text>
                {item.unread > 0 && <View style={styles.unreadBadge}><Text style={styles.unreadText}>{item.unread}</Text></View>}
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};