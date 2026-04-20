import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { createTables } from "./src/db/tables";
import UsersScreen from "./src/ui/UsersScreen";
import ChatScreen from "./src/ui/ChatScreen";
const Stack = createNativeStackNavigator();

export default function App() {
    useEffect(() => {
    createTables();
  }, []);
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Users" component={UsersScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}