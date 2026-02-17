import ThemeSwitcher from "./components/themeSwitcher";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  return (
    <>
      <SafeAreaProvider>
        <ThemeSwitcher />
      </SafeAreaProvider>
    </>
  );
}
