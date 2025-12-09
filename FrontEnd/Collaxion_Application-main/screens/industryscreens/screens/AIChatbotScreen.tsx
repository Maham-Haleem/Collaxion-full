import React, { useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const AIChatbotScreen: React.FC = () => {
  const navigation = useNavigation();
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I am your Industry CXbot. How can I help you with MoUs, internships, or projects?", sender: "bot" }
  ]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const flatListRef = useRef<FlatList>(null);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), text, sender: "user" }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      let botReply = "I can help with that. Please provide more details.";
      if (text.toLowerCase().includes("internship")) {
        botReply = "To create an internship, go to Internships → Post New Internship. You'll need Job Title, Skills, and Description.";
      } else if (text.toLowerCase().includes("mou")) {
        botReply = "For MoUs, go to MoUs → Create New MoU. You can specify university, department, type, duration, and terms.";
      } else if (text.toLowerCase().includes("project")) {
        botReply = "To add a project, go to Projects → Add New Project. Specify title, type, and description.";
      } else if (text.toLowerCase().includes("help")) {
        botReply = "I can help you with:\n• Creating MoUs\n• Posting internships\n• Managing projects\n• Profile updates\n• Message management";
      }
      setMessages(prev => [...prev, { id: Date.now() + 1, text: botReply, sender: "bot" }]);
      setTyping(false);
    }, 2000);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.screenContainer}>
      <Header title="CXbot Assistant" back={true} />
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        renderItem={({ item }) => (
          <View style={[styles.aiBubble, item.sender === "user" ? styles.aiUser : styles.aiBot]}>
            {item.sender === 'bot' && (
              <View style={styles.aiIcon}>
                <Ionicons name="sparkles" size={14} color={COLORS.white} />
              </View>
            )}
            <Text style={item.sender === "user" ? styles.aiUserText : styles.aiBotText}>{item.text}</Text>
          </View>
        )}
        ListFooterComponent={typing ? (
          <View style={{ marginLeft: 20, marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: COLORS.textLight, marginRight: 5 }}>AI is typing</Text>
            <ActivityIndicator size="small" color={COLORS.primary} />
          </View>
        ) : null}
      />
      <View style={styles.inputArea}>
        <TextInput 
          style={styles.chatInput} 
          placeholder="Ask CXbot anything about MoUs, internships, projects..." 
          value={input} 
          onChangeText={setInput}
          onSubmitEditing={() => handleSend(input)}
        />
        <TouchableOpacity 
          style={[styles.sendBtn, { backgroundColor: COLORS.secondary }]} 
          onPress={() => handleSend(input)}
        >
          <Ionicons name="arrow-up" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};