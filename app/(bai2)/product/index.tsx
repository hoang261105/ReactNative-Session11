import { Status } from "@/enums/status";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Product } from "@/interface/product";
import { STORAGE_KEY } from "@/key/storageKey";

export default function ProductScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const storedData = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedData) {
          setProducts(JSON.parse(storedData));
        }
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
      }
    };

    fetchProducts();
  }, []);

  const handleEdit = (item: Product) => {
    router.push(`/product/edit/${item.id}`);
  };

  const handleDelete = (id: number) => {
    Alert.alert("Xác nhận xóa", "Bạn có muốn xóa sản phẩm này không?", [
      {
        text: "Hủy",
        style: "cancel"
      },
      {
        text: "Xóa",
        style: "destructive",
        onPress: async () => {
          try {
            const updatedProducts = products.filter((product) => product.id !== id);
            setProducts(updatedProducts);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts));
            Alert.alert("Thành công!", "Xóa sản phẩm thành công!")
          } catch (error) {
            console.error("Lỗi khi xóa sản phẩm:", error);
          }
        }
      }
    ])
  }

  const renderItem = ({ item }: { item: Product }) => {
    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => router.push(`/product/${item.id}`)}
      >
        <View style={styles.product}>
          <Text style={styles.text}>{item.name}</Text>
          <Text style={styles.price}>
            {item.price.toLocaleString("vi-VN")} VNĐ
          </Text>
          <Text
            style={[
              styles.status,
              {
                color:
                  item.status === Status.ON_SALE
                    ? "green"
                    : item.status === Status.STOP_SELLING
                    ? "red"
                    : "gray",
                borderColor:
                  item.status === Status.ON_SALE
                    ? "green"
                    : item.status === Status.STOP_SELLING
                    ? "red"
                    : "gray",
              },
            ]}
          >
            {item.status == Status.ON_SALE
              ? "Đang bán"
              : item.status === Status.STOP_SELLING
              ? "Ngừng bán"
              : "Chưa bán"}
          </Text>
        </View>

        <View style={styles.action}>
          <TouchableOpacity onPress={() => handleEdit(item)}>
            <Ionicons
              style={styles.edit}
              name="pencil-outline"
              size={24}
              color="black"
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <Ionicons
              style={styles.delete}
              name="trash"
              size={24}
              color="black"
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <TouchableOpacity onPress={() => router.push("/product/add")}>
              <Ionicons name="add-circle" size={32} color="#38A169" />
            </TouchableOpacity>
          ),
        }}
      />

      {/* Danh sách sản phẩm */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>Chưa có sản phẩm nào!</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    justifyContent: "space-between",
    alignItems: "center",
    borderColor: "gray",
    marginHorizontal: 16,
    marginVertical: 16,
    borderRadius: 10,
  },
  product: {
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
  price: {
    fontSize: 16,
    color: "gray",
  },
  status: {
    fontSize: 14,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    textAlign: "center",
    alignSelf: "flex-start",
  },
  empty: {
    alignItems: "center",
    textAlign: "center",
    marginVertical: 16,
  },
  action: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  edit: {
    color: "blue",
  },
  delete: {
    color: "red",
  },
});
