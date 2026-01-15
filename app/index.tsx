import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [screen, setScreen] = useState("loading");

  useEffect(() => {
    checkSubscription();
  }, []);

  const checkSubscription = async () => {
    const subscribed = await AsyncStorage.getItem("subscribed");
    setScreen(subscribed === "true" ? "home" : "onboarding");
  };

  const buySubscription = async () => {
    await AsyncStorage.setItem("subscribed", "true");
    setScreen("home");
  };

  const resetSubscription = async () => {
    await AsyncStorage.removeItem("subscribed");
    setScreen("onboarding");
  };

  const renderContent = () => {
    if (screen === "loading") {
      return (
        <View style={styles.center}>
          <Text style={styles.text}>Загрузка...</Text>
        </View>
      );
    }

    if (screen === "onboarding") {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Добро пожаловать 👋</Text>
          <Text style={styles.text}>
            Здесь вы найдёте полезный и понятный контент, который помогает
            экономить время и сосредоточиться на главном. Мы собрали всё в одном
            месте — без лишнего шума и отвлекающих деталей.
          </Text>
          <Text style={styles.text}>Оформите подписку, чтобы продолжить</Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => setScreen("paywall")}
          >
            <Text style={styles.primaryButtonText}>Продолжить</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (screen === "paywall") {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Подписка</Text>

          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardTitle}>Месяц</Text>
            <Text style={styles.price}>299 ₽</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardTitle}>Год</Text>
            <Text style={styles.price}>
              1999 ₽ <Text style={styles.oldPrice}>2999 ₽</Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={buySubscription}
          >
            <Text style={styles.primaryButtonText}>Оформить</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <Text style={styles.title}>Главный экран</Text>
        <Text style={styles.text}>Ваша подписка активна ✅</Text>
        <Text style={styles.text}>
          Мы часто думаем, что для изменений нужно больше времени, энергии или
          мотивации. На самом деле всё начинается с небольших шагов, которые
          легко встроить в повседневную жизнь. Регулярность важнее идеального
          старта. Когда вы возвращаетесь снова и снова, даже на несколько минут,
          вы создаёте устойчивую привычку. Со временем она начинает работать на
          вас — почти незаметно, но стабильно. Используйте это пространство как
          спокойную точку опоры. Читайте, возвращайтесь, пробуйте новое и
          двигайтесь в своём темпе. Вы уже сделали первый шаг.
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>{renderContent()}</SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 16,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  secondaryButton: {
    marginTop: 32,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E11D48",
  },
  secondaryButtonText: {
    color: "#E11D48",
    fontSize: 14,
    textAlign: "center",
  },
  card: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "500",
  },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
    fontSize: 14,
  },
});
