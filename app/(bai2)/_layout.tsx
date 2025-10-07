import { Tabs, useRouter } from "expo-router";
import React from "react";
import {
  AntDesign,
  FontAwesome,
  FontAwesome6,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";

export default function ProductLayout() {
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        tabBarInactiveTintColor: "#dadada",
        tabBarActiveTintColor: "#d69e2e",
      }}
    >
      <Tabs.Screen
        name="HomeScreen"
        options={{
          title: "Trang chủ",
          tabBarIcon: ({ color }) => (
            <FontAwesome name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="product"
        options={{
          headerShown: false,
          title: "Danh sách sản phẩm",
          tabBarIcon: ({ color }) => (
            <AntDesign name="shop" size={24} color={color} />
          )
        }}
      />

      <Tabs.Screen
        name="AccountScreen"
        options={{
          title: "Tài khoản",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="account" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
