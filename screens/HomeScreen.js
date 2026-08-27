import React from 'react';
import { View, ScrollView, StyleSheet, FlatList } from 'react-native';
import ProductCard from '../components/ProductCard';
import { sampleProducts } from '../data/products';

const HomeScreen = ({ navigation }) => {
  const handleProductPress = (product) => {
    navigation.navigate('ProductDetails', { product });
  };

  const renderProduct = ({ item }) => (
    <ProductCard
      product={item}
      onPress={() => handleProductPress(item)}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={sampleProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  listContent: {
    paddingTop: 10,
    paddingBottom: 20,
  },
});

export default HomeScreen;
