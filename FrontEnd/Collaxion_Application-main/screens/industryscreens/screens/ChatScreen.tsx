import React, { useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

interface ChatScreenProps {
  route: any;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({ route }) => {
  const navigation = useNavigation();
  const { contact } = route.params || { contact: { name: "Industry Liaison Incharge", avatar: "https://ui-avatars.com/api/?name=ILI&background=2C5364&color=fff&size=256" } };
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! How can we help you?", sender: "them", time: "10:00 AM" },
    { id: 2, text: "I'd like to discuss the upcoming internship program", sender: "me", time: "10:02 AM" }
  ]);
  const [input, setInput] = useState("");
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg = { 
      id: Date.now(), 
      text: input, 
      sender: "me", 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: "Sure, let me check the schedule and get back to you.", 
        sender: "them", 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.screenContainer}>
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <Image source={{ uri: contact.avatar }} style={styles.chatHeaderAvatar} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.chatHeaderName}>{contact.name}</Text>
          <Text style={styles.chatHeaderStatus}>Online</Text>
        </View>
      </View>
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        renderItem={({ item }) => (
          <View style={[styles.msgBubble, item.sender === "me" ? styles.msgMe : styles.msgThem]}>
            <Text style={item.sender === "me" ? styles.msgTextMe : styles.msgTextThem}>{item.text}</Text>
            <Text style={styles.msgTime}>{item.time}</Text>
          </View>
        )}
      />
      <View style={styles.inputArea}>
        <TextInput 
          style={styles.chatInput} 
          placeholder="Type a message..." 
          value={input} 
          onChangeText={setInput}
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Ionicons name="send" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};