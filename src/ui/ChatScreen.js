import { View, Text, TextInput, Button, FlatList } from "react-native";
import { useEffect, useState } from "react";
import socket from "../socket/socket";
import { saveMessage, getMessages } from "../db/queries";
import { subscribeNetwork } from "../utils/network";
import dbPromise from "../db/db";

export default function ChatScreen({ route }) {
  const myEmail = "me@gmail.com";
  const friend = route?.params?.user;

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isOnline, setIsOnline] = useState(true);
  console.log("ChatScreen opened with:", friend);

  //  Load messages
  useEffect(() => {
    if (friend) {
      loadMessages();
    }
  }, [friend]);

  const loadMessages = async () => {
    try {
      const data = await getMessages(myEmail, friend);
      setMessages(data || []);
    } catch (error) {
      console.log("Load message error:", error);
    }
  };

  useEffect(() => {
    const unsub = subscribeNetwork(setIsOnline);
    return () => unsub();
  }, []);

  //  Receive messages
  useEffect(() => {
    socket.on("receive_message", async (msg) => {
      try {
        await saveMessage(msg);
        setMessages((prev) => [...prev, msg]);
      } catch (err) {
        console.log("Receive error:", err);
      }
    });

    return () => socket.off("receive_message");
  }, []);

  //  Sync pending messages
  useEffect(() => {
    if (isOnline) {
      syncPending();
    }
  }, [isOnline]);

  const syncPending = async () => {
    try {
      const db = await dbPromise;

      const pending = await db.getAllAsync(
        "SELECT * FROM messages WHERE status = 'pending'"
      );

      pending.forEach((msg) => {
        socket.emit("send_message", msg);
      });
    } catch (err) {
      console.log("Sync error:", err);
    }
  };

  //  Send message
  const sendMessage = async () => {
    if (!message || !friend) return;

    const msg = {
      text: message,
      sender: myEmail,
      receiver: friend,
      status: isOnline ? "sent" : "pending",
      timestamp: new Date().toISOString(),
    };

    try {
      await saveMessage(msg);
      setMessages((prev) => [...prev, msg]);

      if (isOnline) {
        socket.emit("send_message", msg);
      }

      setMessage("");
    } catch (err) {
      console.log("Send error:", err);
    }
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      
      {!friend && (
        <Text style={{ color: "red" }}>No user selected</Text>
      )}

      <FlatList
        data={messages}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <Text
            style={{
              alignSelf:
                item.sender === myEmail ? "flex-end" : "flex-start",
              backgroundColor:
                item.sender === myEmail ? "#DCF8C6" : "#fff",
              padding: 10,
              marginVertical: 5,
              borderRadius: 10,
            }}
          >
            {item.text}
          </Text>
        )}
      />

      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Type message..."
        style={{
          borderWidth: 1,
          padding: 10,
          marginVertical: 10,
        }}
      />

      <Button title="Send" onPress={sendMessage} />
    </View>
  );
}