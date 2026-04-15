import React from "react";
import { View, Image, StyleSheet, FlatList } from "react-native";

export default function App() {

  // Lista com imagens locais
  const imagens = [
    { id: "1", source: require("./assets/benson.jpeg") },
    { id: "2", source: require("./assets/mordecai.webp") },
    { id: "3", source: require("./assets/pairulito.jpg") },
    { id: "4", source: require("./assets/saltitão.jpg") },
    ];

  return (
    <View style={styles.container}>

      <FlatList
        data={imagens}
        keyExtractor={(item) => item.id}

        // 2 imagens por linha
        numColumns={2}

        renderItem={({ item }) => (
          <Image
            source={item.source}
            style={styles.imagem}
          />
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 10,
    marginTop: 40
  },

  imagem: {
    flex: 1,
    height: 120,
    margin: 5,
    borderRadius: 10
  }

});
