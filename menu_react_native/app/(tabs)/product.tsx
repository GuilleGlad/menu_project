import BackButton from '@/components/back-button';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Item } from '../../_types/item';
import { clearProduct, getProduct } from '../lib/routeState';


export default function ProductView() {
  // Use ephemeral route state only (image is set by `setProductImage` before navigation)
  const [item, setItem] = useState<Item | any>(() => {
    try {
      return getProduct();
    } catch (e) {
      return undefined;
    }
  });

  useEffect(() => {
    // Clear ephemeral image on mount so it won't persist for future navigations
    try {
      clearProduct();
    } catch (e) {}
  }, []);
  return (
    <ScrollView
      contentContainerStyle={styles.productContainer}
      
    >
      <BackButton />
      {item ? (
        <View style={styles.productImageContainer}>
          <Image
            source={{ uri: item.image_url }}
            style={styles.productImage}
          />
        </View>
      ) : (
        <View>
            <Image
              source={{ uri: 'https://dummyimage.com/600x400/000/fff' }}
              style={{ width: 300, height: 300, borderRadius: 10 }}
            />
        </View>
      )}
        <View>
          <Text style={styles.titleText}>{item.name}</Text>
          <Text style={styles.defaultText}>{item.description}</Text>
          <Text style={styles.priceDiv}>{item.restaurantCurrency}{item.base_price}</Text>        
        </View>      
    </ScrollView>
  );
}
const win = Dimensions.get('window');
const styles = StyleSheet.create({
  productImage:{
    // flex: 1,
    // resizeMode: 'contain',
    width: win.width ,
    height: win.height * 0.5,
  },
  productImageContainer:{
    flexDirection: 'row',
    // marginTop:100,
    // paddingLeft:50,
    // paddingRight:50,
  },
  productContainer: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center' 
  },

  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  priceDiv:{
    marginLeft: 10,
    marginTop: 10,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    fontSize: 34,
    fontWeight: 'bold',
  },
  titleText:{
    marginLeft: 10,
    fontSize: 24,
    fontWeight: 'bold',
    // lineHeight: 32,
  },
  defaultText:{
    fontSize: 14,
    lineHeight: 24,  
    marginLeft: 10,
    marginRight: 10,  
  }     
});
