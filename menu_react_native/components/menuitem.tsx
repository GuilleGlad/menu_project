import { faCirclePlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { router } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Item } from '../_types/item';
import { setProduct } from '../app/lib/routeState';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
  const showMessage = () => {
    alert('Item Clicked...');
  }

  const handleImageChange = (item: Item, restaurantCurrency: string) => {
        // console.log(itemImage);
        // On web, blur the currently focused element before navigating.
        // This prevents a situation where an ancestor is marked aria-hidden
        // while a descendant still retains focus (Chrome accessibility warning).
        try {
            if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
                document.activeElement.blur();
            }
        } catch {}

        // Save image to ephemeral in-memory state so the actual URL is not exposed in the address bar
        try {
            const item_new = {restaurantCurrency, ...item}
            setProduct(item_new);
        } catch {}

        router.push(`/(tabs)/product`);
    }

export default function MenuItemComponent({itemObject , restaurantCurrency} : any){
    return (
        <ThemedView style={styles.menuItemClass}>
            <ThemedView style={styles.divCol1}>
                <ThemedText type="defaultSemiBold">{itemObject.name}</ThemedText>
                <ThemedText>{itemObject.description}</ThemedText>
                <ThemedView style={styles.priceDiv}>
                    <ThemedText type='subtitle'>{restaurantCurrency}</ThemedText>
                    <ThemedText type='title'>{itemObject.base_price}</ThemedText>
                </ThemedView>
            </ThemedView>
            <ThemedView style={styles.divCol2}>
                <TouchableOpacity onPress={() => handleImageChange(itemObject, restaurantCurrency)}>
                    <View>
                        <Image source={{uri: itemObject.image_url}} style={{width: 125, height: 125, borderRadius: 10}}/>
                    </View>
                </TouchableOpacity>
                <Text style={styles.iconClassBuyContainer} onPress={showMessage}>
                    <FontAwesomeIcon size={30} style={styles.iconClassBuy} icon={faCirclePlus as any} />
                </Text>
            </ThemedView>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    menuItemClass:{
        borderStyle: "solid",
        borderColor: "lightgray",
        borderRadius: 10,
        padding: 4,
        // backgroundColor: "lightgray",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    divCol1:{
        width: "60%"
    },
    divCol2:{
        // width: "40%",
        justifyContent: "flex-end",
        alignItems: "baseline",
        display: "flex",
    },
    iconClassCoins:{
        color: "#e66700ff",
    },
    iconClassBuyContainer:{
        borderRadius: 50,
        borderColor: "#e66700ff",
        // borderWidth: 2,
        backgroundColor: "#ffffffff",
        padding: 3,
        height: 35,
        width: 35,
        right: 2,
        bottom: 2,
        fontWeight: "bold",
        position: "absolute",
    },    
    iconClassBuy:{
        color: "#e66700ff",
        borderColor: "yellow",
        borderWidth: 2,
        height: 30,
        width: 30,
    },
    priceDiv:{
        marginTop: 10,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
    }

});