import React, { useState } from "react";
import {
  Text,
  View,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Product } from "@/interface/product";
import { Status } from "@/enums/status";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEY } from "@/key/storageKey";
import { useRouter } from "expo-router";

export default function AddProduct() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [inputValue, setInputValue] = useState<Product>({
    id: 0,
    name: "",
    price: 0,
    status: "" as Status,
  });

  const [error, setError] = useState({
    name: "",
    price: "",
    status: "",
  });

  const handleAdd = async () => {
    let isValid = true;

    let newErrors = { name: "", price: "", status: "" };

    if (!inputValue.name.trim()) {
      newErrors.name = "Tên sản phẩm không được để trống";
      isValid = false;
    }

    if (isNaN(inputValue.price) || inputValue.price <= 0) {
      newErrors.price = "Giá tiền phải lớn hơn 0";
      isValid = false;
    }

    if (!inputValue.status) {
      newErrors.status = "Vui lòng chọn trạng thái sản phẩm";
      isValid = false;
    }

    setError(newErrors);

    if (!isValid) return;

    const product: Product = {
      id: Math.ceil(Math.random() * 10000000000),
      name: inputValue.name,
      price: inputValue.price,
      status: inputValue.status,
    };

    const storedData = await AsyncStorage.getItem(STORAGE_KEY);
    const existingProducts: Product[] = storedData
      ? JSON.parse(storedData)
      : [];

    const updatedProducts = [...existingProducts, product];

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts));

    setProducts(updatedProducts);
    setInputValue({ id: 0, name: "", price: 0, status: "" as Status });
    setError({ name: "", price: "", status: "" });

    Alert.alert("✅ Thành công", "Thêm sản phẩm thành công!", [
      {
        text: "OK",
        onPress: () => router.push("/product"),
      },
    ]);
  };

  const handleChange = (field: keyof Product, value: string) => {
    setInputValue({
      ...inputValue,
      [field]: value,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.element}>
        <Text style={styles.title}>Tên sản phẩm</Text>
        <TextInput
          placeholder="Ví dụ: Áo thun"
          value={inputValue.name}
          style={styles.input}
          onChangeText={(text) => handleChange("name", text)}
        />
        {error.name && <Text style={styles.error}>{error.name}</Text>}
      </View>

      <View style={styles.element}>
        <Text style={styles.title}>Giá tiền (VNĐ)</Text>
        <TextInput
          keyboardType="numeric"
          style={styles.input}
          value={inputValue.price ? String(inputValue.price) : ""}
          placeholder="Nhập giá tiền"
          onChangeText={(text) => handleChange("price", text)}
        />
        {error.price && <Text style={styles.error}>{error.price}</Text>}
      </View>

      <View style={styles.element}>
        <Text style={styles.title}>Trạng thái</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={inputValue.status}
            onValueChange={(value) => handleChange("status", value)}
          >
            <Picker.Item label="Chọn trạng thái" value="" />
            <Picker.Item label="Đang bán" value={Status.ON_SALE} />
            <Picker.Item label="Chưa bán" value={Status.NOT_YET_SOLD} />
            <Picker.Item label="Ngừng bán" value={Status.STOP_SELLING} />
          </Picker>
        </View>
        {error.status && <Text style={styles.error}>{error.status}</Text>}
      </View>

      <TouchableOpacity style={styles.buttonAdd} onPress={handleAdd}>
        <Text style={styles.buttonText}>THÊM SẢN PHẨM</Text>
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
  title: {
    fontSize: 18,
    fontWeight: 600,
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
    backgroundColor: "#d69e2e",
    borderRadius: 10,
  },
  buttonText: {
    textAlign: "center",
    color: "#fff",
  },
  error: {
    fontSize: 14,
    color: "red",
  },
});
