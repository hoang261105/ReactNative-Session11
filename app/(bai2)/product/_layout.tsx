import { Stack } from "expo-router";
import React from "react";

export default function ProductLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Danh sách sản phẩm" }} />
      <Stack.Screen name="[id]" options={{ title: "Chi tiết sản phẩm" }} />
      <Stack.Screen
        name="add"
        options={{
          title: "Thêm sản phẩm",
          presentation: "card",
          headerBackTitle: "Quay lại",
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="edit/[id]"
        options={{
          title: "Cập nhật sản phẩm",
          presentation: "card",
          headerBackTitle: "Quay lại",
          headerShown: true,
        }}
      />
    </Stack>
  );
}
