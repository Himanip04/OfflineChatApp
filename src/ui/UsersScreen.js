import { View, Text, FlatList, TextInput, Button } from "react-native";
import { useEffect, useState } from "react";
import { addUser, getUsers } from "../db/queries";

export default function UsersScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);

  //  Load users (async)
  const loadUsers = async () => {
    const data = await getUsers();
    console.log("Users:", data); // debug
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  //  Add user (async)
  const handleAddUser = async () => {
    if (!email) return;

    await addUser(email);   // wait for DB
    setEmail("");

    await loadUsers();      // refresh list immediately
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      
      <Text style={{ fontSize: 20 }}>Add Friend</Text>

      <TextInput
        placeholder="Enter email"
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth: 1,
          marginVertical: 10,
          padding: 10,
        }}
      />

      <Button title="Add User" onPress={handleAddUser} />

      <Text style={{ marginTop: 20, fontSize: 18 }}>
        Friends List
      </Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text
            style={{
              padding: 10,
              borderBottomWidth: 1,
            }}
            onPress={() =>
              navigation.navigate("Chat", { user: item.email })
            }
          >
            {item.email}
          </Text>
        )}
      />
    </View>
  );
}