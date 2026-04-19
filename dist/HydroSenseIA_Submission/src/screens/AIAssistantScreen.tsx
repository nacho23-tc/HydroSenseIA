import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { answerHydroSenseQuestion } from "../services/chatService";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const suggestions = ["¿Qué debo hacer ahora?", "¿Cómo está el pH?", "¿Necesita riego?", "¿Cómo está el cultivo?"];

export function AIAssistantScreen() {
  const { activeCrop, readings, recommendations } = useHydroSense();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      role: "assistant",
      text: "Soy el asistente IA de HydroSense. Puedes preguntarme por agua, pH, temperatura, riego o recomendaciones del cultivo."
    }
  ]);

  function ask(text = input) {
    const question = text.trim();
    if (!question) {
      return;
    }

    const answer = answerHydroSenseQuestion(question, readings, activeCrop, recommendations);
    setMessages((current) => [
      ...current,
      { id: `u-${Date.now()}`, role: "user", text: question },
      { id: `a-${Date.now()}`, role: "assistant", text: answer }
    ]);
    setInput("");
  }

  return (
    <Screen>
      <Header title="AI Assistant" subtitle="Ask questions about crop health, irrigation, and sensor readings." />

      <View style={styles.suggestionRow}>
        {suggestions.map((item) => (
          <Pressable key={item} onPress={() => ask(item)} style={styles.suggestion}>
            <Text style={styles.suggestionText}>{item}</Text>
          </Pressable>
        ))}
      </View>

      {messages.map((message) => (
        <Card key={message.id} style={message.role === "assistant" ? styles.assistantCard : styles.userCard}>
          <View style={styles.messageHeader}>
            <MaterialCommunityIcons name={message.role === "assistant" ? "robot-outline" : "account-outline"} size={20} color={message.role === "assistant" ? theme.colors.primary : theme.colors.secondary} />
            <Text style={styles.messageRole}>{message.role === "assistant" ? "HydroSense IA" : "Admin"}</Text>
          </View>
          <Text style={styles.messageText}>{message.text}</Text>
        </Card>
      ))}

      <Card style={styles.inputCard}>
        <TextInput value={input} onChangeText={setInput} placeholder="Pregunta al asistente..." style={styles.input} multiline />
        <PrimaryButton label="Enviar" onPress={() => ask()} style={styles.sendButton} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  suggestionRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: theme.spacing.md },
  suggestion: { backgroundColor: "#EAF8F2", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },
  suggestionText: { color: theme.colors.secondary, fontSize: 12, fontWeight: "900" },
  assistantCard: { marginBottom: theme.spacing.sm },
  userCard: { backgroundColor: "#F4FAFE", marginBottom: theme.spacing.sm },
  messageHeader: { alignItems: "center", flexDirection: "row", gap: 8, marginBottom: 8 },
  messageRole: { color: theme.colors.text, fontSize: 13, fontWeight: "900" },
  messageText: { color: theme.colors.text, fontSize: 14, lineHeight: 21 },
  inputCard: { marginTop: theme.spacing.md },
  input: { color: theme.colors.text, fontSize: 15, minHeight: 70, textAlignVertical: "top" },
  sendButton: { marginTop: theme.spacing.sm }
});
