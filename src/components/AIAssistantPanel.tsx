import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { answerHydroSenseQuestion } from "../services/chatService";
import { Card } from "./Card";
import { PrimaryButton } from "./PrimaryButton";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  source?: string;
}

interface Props {
  compact?: boolean;
}

const suggestions = ["Que debo hacer ahora?", "Como esta el pH?", "Necesita riego?", "Como esta el cultivo?"];

export function AIAssistantPanel({ compact = false }: Props) {
  const { activeCrop, readings, recommendations } = useHydroSense();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      role: "assistant",
      text: "Soy el asistente IA de HydroSense. Puedes preguntarme por agua, pH, temperatura, riego o recomendaciones del cultivo."
    }
  ]);

  async function ask(text = input) {
    const question = text.trim();
    if (!question || loading) {
      return;
    }

    setLoading(true);
    const userMessage: Message = { id: `u-${Date.now()}`, role: "user", text: question };
    const thinkingMessage: Message = {
      id: `thinking-${Date.now()}`,
      role: "assistant",
      text: "Analizando sensores, cultivo activo y recomendaciones...",
      source: "HydroSense IA"
    };

    setMessages((current) => [...current, userMessage, thinkingMessage]);
    setInput("");

    const answer = await answerHydroSenseQuestion(question, readings, activeCrop, recommendations);
    setMessages((current) =>
      current.map((message) =>
        message.id === thinkingMessage.id
          ? { id: `a-${Date.now()}`, role: "assistant", text: answer.text, source: answer.source }
          : message
      )
    );
    setLoading(false);
  }

  return (
    <View style={[styles.container, compact && styles.compactContainer]}>
      <View style={styles.suggestionRow}>
        {suggestions.map((item) => (
          <Pressable key={item} onPress={() => ask(item)} style={styles.suggestion}>
            <Text style={styles.suggestionText}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <ScrollView style={compact ? styles.compactMessages : undefined} showsVerticalScrollIndicator={false}>
        {messages.map((message) => (
          <Card key={message.id} style={message.role === "assistant" ? styles.assistantCard : styles.userCard}>
            <View style={styles.messageHeader}>
              <MaterialCommunityIcons name={message.role === "assistant" ? "robot-outline" : "account-outline"} size={20} color={message.role === "assistant" ? theme.colors.primary : theme.colors.secondary} />
              <Text style={styles.messageRole}>{message.role === "assistant" ? "HydroSense IA" : "Admin"}</Text>
            </View>
            <Text style={styles.messageText}>{message.text}</Text>
            {message.source ? (
              <View style={styles.sourceBadge}>
                <Text style={styles.sourceText}>{message.source}</Text>
              </View>
            ) : null}
          </Card>
        ))}
      </ScrollView>

      <Card style={styles.inputCard}>
        <TextInput value={input} onChangeText={setInput} placeholder="Pregunta al asistente..." style={styles.input} multiline />
        <PrimaryButton label={loading ? "Pensando..." : "Enviar"} onPress={() => ask()} loading={loading} disabled={loading} style={styles.sendButton} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  compactContainer: { minHeight: 420 },
  suggestionRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: theme.spacing.md },
  suggestion: { backgroundColor: "#EAF8F2", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },
  suggestionText: { color: theme.colors.secondary, fontSize: 12, fontWeight: "900" },
  compactMessages: { maxHeight: 330 },
  assistantCard: { marginBottom: theme.spacing.sm },
  userCard: { backgroundColor: "#F4FAFE", marginBottom: theme.spacing.sm },
  messageHeader: { alignItems: "center", flexDirection: "row", gap: 8, marginBottom: 8 },
  messageRole: { color: theme.colors.text, fontSize: 13, fontWeight: "900" },
  messageText: { color: theme.colors.text, fontSize: 14, lineHeight: 21 },
  sourceBadge: { alignSelf: "flex-start", backgroundColor: "#EAF8F2", borderRadius: 8, marginTop: 10, paddingHorizontal: 10, paddingVertical: 6 },
  sourceText: { color: theme.colors.secondary, fontSize: 11, fontWeight: "900" },
  inputCard: { marginTop: theme.spacing.md },
  input: { color: theme.colors.text, fontSize: 15, minHeight: 70, textAlignVertical: "top" },
  sendButton: { marginTop: theme.spacing.sm }
});
