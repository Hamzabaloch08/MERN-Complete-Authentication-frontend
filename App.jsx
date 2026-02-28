import { NavigationContainer } from "@react-navigation/native";
import * as Linking from "expo-linking";
import StackNavigator from "./navigation/Navigator";

const linking = {
  prefixes: [Linking.createURL("/"), "todoapp://"],
  config: {
    screens: {
      Login: "verified",
    },
  },
};

export default function App() {
  return (
    <NavigationContainer linking={linking}>
      <StackNavigator />
    </NavigationContainer>
  );
}
