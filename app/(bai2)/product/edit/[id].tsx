import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  TextInput,
  StyleSheet,
  Button,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useRoute } from "@react-navigation/native";
import { useGlobalSearchParams, useRouter } from "expo-router";
import { Product } from "@/interface/product";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEY } from "@/key/storageKey";
import { Status } from "@/enums/status";

export default function UpdateProduct() {
  const { id } = useGlobalSearchParams();
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const router = useRouter();

  // Lấy mảng từ AsyncStorage
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const storedData = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedData) {
          const parsedProducts: Product[] = JSON.parse(storedData);
          setProducts(parsedProducts);

          const productFind = parsedProducts.find(
            (item) => item.id === Number(id)
          );
          setEditProduct(productFind || null);
        }
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
      }
    };

    fetchProducts();
  }, [id]);

  const handleUpdate = async () => {
    if (!editProduct) return;

    const updateList = products.map((product) =>
      product.id === editProduct.id ? editProduct : product
    );

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updateList));
    Alert.alert("Thành công", "Cập nhật sản phẩm thành công!", [
      {
        text: "OK",
        onPress: () => router.push("/product"),
      },
    ]);
  };

  const handleChange = (field: keyof Product, value: string) => {
    if (editProduct) {
      setEditProduct({
        ...editProduct,
        [field]: value,
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.element}>
        <Text>Tên sản phẩm</Text>
        <TextInput
          placeholder="Ví dụ: Áo thun"
          style={styles.input}
          value={editProduct?.name}
          onChangeText={(text) => handleChange("name", text)}
        />
      </View>

      <View style={styles.element}>
        <Text>Giá tiền (VNĐ)</Text>
        <TextInput
          keyboardType="numeric"
          style={styles.input}
          placeholder="Nhập giá tiền"
          value={editProduct?.price ? String(editProduct.price) : ""}
          onChangeText={(text) => handleChange("price", text)}
        />
      </View>

      <View style={styles.element}>
        <Text>Trạng thái</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={editProduct?.status}
            onValueChange={(text) => handleChange("status", text)}
          >
            <Picker.Item label="Đang bán" value={Status.ON_SALE} />
            <Picker.Item label="Chưa bán" value={Status.NOT_YET_SOLD} />
            <Picker.Item label="Ngừng bán" value={Status.STOP_SELLING} />
          </Picker>
        </View>
      </View>

      <TouchableOpacity style={styles.buttonAdd} onPress={handleUpdate}>
        <Text style={styles.buttonText}>CẬP NHẬT</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  element: {
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    overflow: "hidden",
  },
  buttonAdd: {
    paddingVertical: 10,
    marginBottom: 16,
    backgroundColor: "#d69e2e",
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
  },
});
