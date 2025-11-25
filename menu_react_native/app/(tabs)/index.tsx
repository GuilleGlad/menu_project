import { Item } from '@/_types/item';
import MenuItemComponent from '@/components/menuitem';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { faLocationCrosshairs } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import Constants from 'expo-constants';
import { useEffect, useRef, useState } from 'react';
import { FlatList, Image, SectionList, StyleSheet, Text, View } from 'react-native';
import { Menu } from '../../_types/menu';
import { Restaurant } from '../../_types/restaurant';


export default function HomeScreen() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menu, setMenu] = useState<Menu | null>(null);
  const [section, setSection] = useState<any>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const [menuVisible, setMenuVisible] = useState<boolean>(false);
  const menuItems: any = useRef([]);
  const menuList: any = useRef<SectionList<any> | null>(null);

  const updateSectionProps = (item: any) => {
    setSection(item.name);
    const index = menu?.sections?.findIndex((s: any) => s.id === item.id);
    if (index !== undefined && index !== -1) {
      let offset = 0;
      for (let i = 0; i < index; i++) {
        const section = menu?.sections ? (menu.sections[i] as any) : null;
        if (section) {
          offset += 40; // Approximate header height
          const itemsLength = Array.isArray((section as any).items) ? (section as any).items.length : 0;
          offset += itemsLength * 160; // Approximate item height
        }
      }
      menuList.current?.scrollToLocation({ sectionIndex: index, itemIndex: 0, animated: true, viewOffset: 0 });
    }
  }

  useEffect(() => {
    const apiUrl =
      // new SDK: expoConfig.extra
      (Constants.expoConfig?.extra as any)?.EXPO_REACT_APP_URL ||
      // older SDK: manifest.extra
      (Constants.manifest as any)?.extra?.EXPO_REACT_APP_URL ||
      // fallback to process.env for metro/dev environment
      process.env.EXPO_REACT_APP_URL ||
      'No URL found';
    setUrl(apiUrl);

    const slugConst =
      // new SDK: expoConfig.extra
      (Constants.expoConfig?.extra as any)?.EXPO_REACT_RESTAURANT_SLUG ||
      // older SDK: manifest.extra
      (Constants.manifest as any)?.extra?.EXPO_REACT_RESTAURANT_SLUG ||
      // fallback to process.env for metro/dev environment
      process.env.EXPO_REACT_RESTAURANT_SLUG ||
      'No Slug Found';
    setSlug(slugConst);
    fetch(apiUrl + '/v1/public/restaurants/' + slugConst)
      .then((response) => response.json())
      .then((data) => {
        setRestaurant(data)
        fetch(apiUrl + '/v1/public/menus/' + data.slug + "/snapshot")
          .then((response) => response.json())
          .then((menuData) => {
            setMenu(menuData);
            if (menuData.sections && menuData.sections.length > 0) {
              setSection(menuData.sections[0].name);
            }
          }).catch((error) => console.error('Error fetching menus:', error));
      })
      .catch((error) => console.error('Error fetching restaurants:', error));
  }, []);

  function getAddressToShow(restaurant: Restaurant | null): string {
    if (!restaurant) return '';
    const parts = [
      restaurant.address_line1,
      restaurant.address_line2,
      restaurant.city,
      // restaurant.region,
      // restaurant.country_code,
      // restaurant.postal_code,
    ].filter(Boolean) as string[];
    return parts.join(' ');
  }

  const showMessage = () => {
    alert('Getting location...');
  }

  const sectionsData = (menu?.sections ?? []).map((s: any) => ({
    ...s,
    title: s.name,
    data: s.items ?? [],
  }));

  return (
    <>
      <View style={styles.headerContainer} >
        <Image source={{ uri: restaurant?.cover_image_url }} style={styles.headerImage}/>
        <Image source={{ uri: restaurant?.logo_url }} style={styles.logoImg} />
        <ThemedText style={styles.restaurantTitle}>{restaurant?.name}</ThemedText>
        <ThemedText style={styles.addressText} onPress={showMessage}><FontAwesomeIcon style={styles.addressText} icon={faLocationCrosshairs as any} />&nbsp;{getAddressToShow(restaurant)}</ThemedText>
      </View>
      {
        menuVisible && <ThemedView>
          <FlatList data={menu?.sections}
            horizontal={true}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <ThemedView style={(item.name == section) ? styles.stepContainerSel : styles.stepContainer} >
                <Text onPress={() => updateSectionProps(item)}>{item.name}</Text>
              </ThemedView>
            )}
          />
        </ThemedView>
      }
      <SectionList
        ref={menuList}
        sections={sectionsData}
        keyExtractor={(item: Item) => item.id}
        renderSectionHeader={({ section: s }: any) => (
          <ThemedView style={(s.title == section) ? styles.stepContainerSel : styles.stepContainer}>
            <Text style={styles.subtitle}>{s.title}</Text>
          </ThemedView>
        )}
        renderItem={({ item }: any) => (
          <MenuItemComponent key={item.id} itemObject={item} restaurantCurrency={restaurant?.currency_code} />
        )}
        stickySectionHeadersEnabled={false}
        onScroll={(e) => {
          const y = e.nativeEvent.contentOffset?.y ?? 0;
          // show menu when scrolled down (y > 0), hide when at top
          setMenuVisible(y > 0);
        }}
        scrollEventThrottle={16}
      />
    </>
  );
}



const styles = StyleSheet.create({
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  restaurantTitle: {
    fontSize: 28,
    color: '#000000ff',
    backgroundColor: '#ffffff',
    // borderRadius: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 6,
    boxShadow: '0px 4px 6px rgba(206, 206, 206, 0.81)',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 100,
  },
  addressText: {
    borderRadius: 10,
    fontSize: 14,
    color: '#000000ff',
    backgroundColor: '#ffffff',
    textAlign: 'center',

    padding: 2,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainerSel: {
    gap: 10,
    marginLeft: 5,
    marginRight: 5,
    marginBottom: 8,
    paddingRight: 5,
    paddingLeft: 5,
    paddingTop: 10,
    paddingBottom: 10,
    borderWidth: 2,
    borderRadius: 10,
    borderColor: "#fc9f8fff",
    backgroundColor: "#ffffffff",
    // boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.01)',
  },
  stepContainer: {
    gap: 10,
    marginLeft: 5,
    marginRight: 5,
    marginBottom: 8,
    paddingRight: 5,
    paddingLeft: 5,
    paddingTop: 10,
    paddingBottom: 10,
    borderWidth: 2,
    borderRadius: 10,
    borderColor: "#DDD",
    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.5)',
    backgroundColor: "#ffffffff",
  },
  headerImage:{
    height: '100%',
    width: '100%',
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  headerContainer:{
    height: 200,
    alignItems: 'center',
  },
  logoImg: {
    marginTop: 10,
    height: 80,
    width: 80,
    backgroundColor: "#ffffff",
    borderRadius: 50,
    borderWidth: 6,
    borderColor: "#000000ff",
    top: 0,
    position: 'absolute',
    zIndex: 10,
  },  
  headerImg: {
    height: "100%",
    width: "100%",
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  headerTitle: {
    display: 'flex',
    marginTop: 150,
    flexDirection: 'column',
    alignItems: 'center',
    flexWrap: 'nowrap',
    justifyContent: 'center'
  },
  item: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  itemText: {
    fontSize: 16
  },
  header: {
    padding: 15,
    backgroundColor: '#f4f4f4'
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold'
  }

});

