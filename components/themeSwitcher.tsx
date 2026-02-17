import { useEffect, useState } from "react";
import { View, Text, Pressable, StyleSheet, StatusBar } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const storeTheme = async (value: boolean) => {
  try {
    await AsyncStorage.setItem("theme", JSON.stringify(value));
  } catch (e) {
    console.log(e);
  }
};

const getTheme = async () => {
  try {
    const value = await AsyncStorage.getItem("theme");
    if (value !== null) {
      return JSON.parse(value);
    } else {
      storeTheme(false);
      return false;
    }
  } catch (e) {
    console.log(e);
  }
};

export default function ThemeSwitcher() {
  const [isNight, setIsNight] = useState(false);
  const [reload, setReload] = useState(false);

  const handleTheme = async () => {
    await storeTheme(!isNight);
    setReload((prevData) => !prevData);
  };

  useEffect(() => {
    const fetchTheme = async () => {
      const localTheme = await getTheme();
      console.log(localTheme);
      setIsNight(localTheme);
    };
    fetchTheme();
  }, [reload]);

  return (
    <>
      <StatusBar barStyle={isNight ? "light-content" : "dark-content"} />
      <View style={isNight ? [styles.main, styles.bgNight] : [styles.main, styles.bgDay]}>
        <Text style={isNight ? [styles.title, styles.titleNight] : [styles.title, styles.titleDay]}>
          Theme Switcher
        </Text>
        <Pressable onPress={handleTheme}>
          <Text style={isNight ? [styles.btn, styles.btnNight] : [styles.btn, styles.btnDay]}>
            {isNight ? "Day" : "Night"}
          </Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  bgDay: {
    backgroundColor: "#fffcf2",
  },
  bgNight: {
    backgroundColor: "#003049",
  },
  title: {
    fontSize: 30,
    marginBottom: 30,
    textDecorationLine: "underline",
  },
  titleDay: {
    color: "#003049",
  },
  titleNight: {
    color: "#fffcf2",
  },
  btn: {
    fontSize: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  btnDay: {
    backgroundColor: "#003049",
    color: "#fffcf2",
  },
  btnNight: {
    color: "#003049",
    backgroundColor: "#fffcf2",
  },
});
