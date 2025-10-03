import React, {useEffect, useState} from 'react';
import {
  Modal,
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  FlatList,
  Pressable,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import MessageItem from '../messageItem';
import {external} from '../../../styles/externalStyle';
import {styles} from './styles';
import color from '../../../themes/appColors';
import api from '../../../api/axiosAPI';
import {Buffer} from 'buffer';
import {useValues} from '../../../../App';

const App = () => {
  const {isDark} = useValues();
  const [isModalVisible, setModalVisible] = useState(false);
  const [activeNotification, setActiveNotification] = useState();
  const [image, setImage] = useState();
  const openModal = async (item: any) => {
    setImage();
    setActiveNotification(item);
    const fetchProfilePicture = async () => {
      try {
        const profilePic = item?.image;
        if (profilePic) {
          let photoFileName = null;
          if (profilePic.includes('[') == false) {
            photoFileName = profilePic.split('/').pop().split('"')[0];
          } else {
            photoFileName = JSON.parse(profilePic)[0]
              .split('/')
              .pop()
              .split('"')[0];
          }

          const response: any = await api.get(
            `/api/v1/file/files/${photoFileName}`,
            {
              responseType: 'arraybuffer',
            },
          );

          if (response) {
            const mimeType = photoFileName.split('.').pop();
            const base64String = Buffer.from(response, 'binary').toString(
              'base64',
            );

            setImage(`data:image/${mimeType};base64,${base64String}`);
          } else {
            throw new Error('No response data received.');
          }
        } else {
          setImage();
        }
      } catch (err) {
        console.error(err);
      }
      //
    };
    fetchProfilePicture();

    setModalVisible(true);
  };
  const ItemSeparatorComponent = () => {
    return <View style={styles.viewWidth} />;
  };
  const renderItem = ({item}) => (
    <Pressable onPress={() => openModal(item)}>
      <MessageItem item={item} />
    </Pressable>
  );
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);

  const styless = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    button: {
      backgroundColor: '#007BFF',
      padding: 15,
      borderRadius: 5,
    },
    buttonText: {
      color: '#FFF',
      fontWeight: 'bold',
    },
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: '#FFF',
      padding: 20,
      borderRadius: 10,

      height: image ? '60%' : '40%',
      width: '80%',
      paddingHorizontal: 20,
      paddingTop: 40,
      alignSelf: 'center',
      elevation: 2,
    },
    modalText: {
      fontSize: 18,
      marginBottom: 15,
    },
    closeButton: {
      backgroundColor: '#FF0000',
      padding: 10,
      borderRadius: 5,
    },
    closeButtonText: {
      color: '#FFF',
      fontWeight: 'bold',
    },

    stretch: {
      width: '100%',
      height: 200,
      resizeMode: 'contain',
    },
  });
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(15);

  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true); // To check if more data is available
  const fetchData = async () => {
    // if (isLoading || !hasMore) return; // Prevent multiple requests at once
    setIsLoading(true);
    try {
      const notification = await api.get(
        `/notification/passenger?pageNumber=${page}&pageSize=${pageSize}`,
      );
      const formatedNotification = notification?.map((x, index) => {
        return {
          id: 0,
          title: x.title,
          subtitle: x.subject,
          body: x.body,
          time: x.created_at,
          icon: <Icon name="notification" size={25} color={color.red} />,
          image: x.image,
          key: index,
        };
      });

      setItems(formatedNotification);
      setHasMore(notification?.length > 0); // Check if more data is available
      // setPage((prevPage) => prevPage + 1);
      setPageSize(pageSize + 15);
    } catch {}
  };

  const renderFooter = () => {
    if (!isLoading) return null;
    return (
      <View style={styles1.footer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  };

  const styles1 = StyleSheet.create({
    item: {
      padding: 20,
      borderBottomWidth: 1,
      borderColor: '#ccc',
    },
    footer: {
      padding: 10,
      alignItems: 'center',
    },
  });
  return (
    <View>
      <Text style={{fontWeight: 700, marginBottom: 40}}></Text>
      <FlatList
        ItemSeparatorComponent={ItemSeparatorComponent}
        data={items}
        renderItem={renderItem}
        contentContainerStyle={[external.mh_15]}
        onEndReached={fetchData} // Trigger fetch when reaching the end
        onEndReachedThreshold={0.5} // Fetch when 50% away from the end
        ListFooterComponent={renderFooter} // Show loading indicator at the bottom
      />
      <Modal
        statusBarTranslucent
        visible={isModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)} // Handles hardware back button on Android
      >
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View
            style={[
              styless.overlay,
              {backgroundColor: isDark ? color.bgDark : color.whiteColor},
            ]}>
            <TouchableWithoutFeedback>
              <View
                style={[
                  styless.modalContent,
                  {
                    backgroundColor: isDark
                      ? color.darkPrimary
                      : color.whiteColor,
                  },
                ]}>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={{position: 'absolute', right: 0, padding: 20}}>
                  <Icon name="close" color={color.red} size={20} />
                </TouchableOpacity>
                {/* <View style={{ top: 40 }}> */}
                <ScrollView>
                  <Text
                    style={{
                      width: '100%',
                      fontSize: 20,
                      fontWeight: 700,
                      color: isDark ? color.whiteColor : color.red,
                      textAlign: 'center',
                      padding: 15,
                    }}>
                    {activeNotification?.title}
                  </Text>
                  {image && (
                    <Image
                      source={{uri: image}}
                      style={styless.stretch}></Image>
                  )}
                  <Text
                    style={{
                      paddingTop: 10,
                      width: '100%',
                      fontSize: 16,
                      color: isDark ? color.lightgrey2 : color.blackColor,
                    }}>
                    {activeNotification?.subtitle}
                  </Text>
                </ScrollView>
                {/* </View> */}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

export default App;
