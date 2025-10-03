import React, { useState, useEffect, FC } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  Pressable,
  Image,
} from 'react-native';
import { commonStyles } from '../../styles/commonStyle';
import { external } from '../../styles/externalStyle';
import { Back, Send, Mic, Emoji, More } from '../../utils/icons';
import color from '../../themes/appColors';
import { useValues } from '../../../App';
import { styles } from './styles';
import { templeton_Peck } from '../../constant/index';
import EmojiPicker from 'rn-emoji-keyboard';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import Voice from '@react-native-voice/voice';
import Images from '../../utils/images/index';
import fonts from '../../themes/appFonts';
import CircleButton from '../../commonComponent/circleButton';
import Ionicons from 'react-native-vector-icons/Ionicons';

type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;

const ChatScreen: React.FC = () => {
  const { goBack } = useNavigation<ProfileScreenProps>();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hi! How are you?', sender: 'sender', sendTime: '12:30 AM' },
    {
      id: '2',
      text: 'Hello ! How can i help you ?',
      sender: 'receiver',
      sendTime: '12:30 AM',
    },
    {
      id: '3',
      text: "I'm doing well too.",
      sender: 'sender',
      sendTime: '12:30 AM',
    },
    {
      id: '4',
      text: "I'm good, thanks. How about you?",
      sender: 'receiver',
      sendTime: '12:30 AM',
    },
  ]);
  const [started, setStarted] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const {
    isDark,
  } = useValues();



  const getCurrentTime = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const amPM = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;

    return `${hours}:${minutes < 10 ? '0' : ''}${minutes} ${amPM}`;
  };

  const sendMessage = () => {
    if (message.trim() === '') {
      return;
    }

    const currentTime = getCurrentTime();

    setMessages(prevMessages => [
      ...prevMessages,
      {
        id: (prevMessages.length + 1).toString(),
        text: message,
        sender: 'sender',
        sendTime: currentTime,
      },
    ]);
    setMessage('');
  };

  const handlePick = (emoji: { emoji: string }): void => {
    if (emoji && emoji.emoji) {
      setMessage(prev => prev + emoji.emoji);
    }
  };

  const onSpeechStart = () => {
    setStarted(true);
  };

  const onSpeechEnd = () => {
    setStarted(false);
  };

  const onSpeechResults = e => {
    if (e.value && e.value.length > 0) {
      setResults(e.value);
      setMessage(prev => prev + ' ' + e.value[0]);
    }
  };

  const startRecognizing = async () => {
    try {
      await Voice.start('en-US');
      setResults([]);
    } catch (e) {
      console.error(e);
    }
  };

  const stopRecognizing = async () => {
    try {
      await Voice.stop();
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStart;
    Voice.onSpeechEnd = onSpeechEnd;
    Voice.onSpeechResults = onSpeechResults;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const clearChat = () => {
    setMessages('');
  };

  const {
    bgFullStyle,
    bgFullLayout,
    textColorStyle,
    viewRTLStyle,
    textRTLStyle,
    t,
  } = useValues();
  return (
    <View style={[commonStyles.flexContainer]}>
      <View
        style={[
          styles.view_Main,
          { backgroundColor: bgFullStyle, flexDirection: viewRTLStyle },
        ]}>
        <CircleButton
          onPress={goBack}
          color={isDark ? color.darkGrey1 : color.whiteColor}
          IconComponent={() => (
            <Ionicons name="arrow-back" size={30} color={color.blackColor} />
          )}
          size={50}
          style={{
            marginLeft: 25,
            top: 35,
            position: 'absolute',
            zIndex: 2,
          }}
        />
        <View style={[external.mh_20, external.fg_1, { top: 15 }]}>
          <Text
            style={[
              styles.templetionStyle,
              { color: color.blackColor, textAlign: 'center' },
            ]}>
            {templeton_Peck}
          </Text>
          <Text
            style={[
              commonStyles.mediumTextBlack12,
              external.mt_2,
              { color: color.buttonBg, textAlign: 'center' },
            ]}>
            Online
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.backButton, { borderColor: color.border }]}
          onPress={() => setModalVisible(true)}>
          <More />
        </TouchableOpacity>

        <Modal
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}>
          <TouchableOpacity
            style={styles.modalContainer}
            onPress={() => setModalVisible(false)}
            activeOpacity={1}>
            <View style={styles.modalSub}>
              <TouchableOpacity
                style={styles.modalTextView}
                onPress={() => {
                  /* Handle option 1 */
                }}>
                <Text style={styles.modalText}>Call now</Text>
              </TouchableOpacity>
              <View style={styles.modalBorder} />
              <TouchableOpacity
                style={styles.modalTextView}
                onPress={clearChat}>
                <Text style={styles.modalText}>Clear chat</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
      <FlatList
        contentContainerStyle={[
          external.fx_1,
          external.js_end,
          external.ph_20,
          { backgroundColor: bgFullLayout },
        ]}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <>
            {item.sender !== 'sender' && (
              <Image source={Images.profileUser} style={styles.receiverImage} />
            )}

            <View
              style={[
                styles.messageContainer,
                item.sender === 'sender'
                  ? styles.senderMessage
                  : styles.receiverMessage,
              ]}>
              <View>
                <Text
                  style={[
                    styles.messageText,
                    item.sender === 'sender'
                      ? styles.messageTextReceive
                      : styles.receiverMessage1,
                  ]}>
                  {item.text}
                </Text>
                <Text
                  style={[
                    commonStyles.smallTextRegularGrey,
                    external.mt_5,
                    { textAlign: 'right', fontFamily: fonts.regular },
                  ]}>
                  {item.sendTime}
                </Text>
              </View>
            </View>
          </>
        )}
      />

      <View style={[styles.inputContainer, { backgroundColor: bgFullLayout }]}>
        <View
          style={[
            styles.textInputView,
            {
              backgroundColor: bgFullStyle,
              flexDirection: viewRTLStyle,
            },
          ]}>
          <TouchableOpacity activeOpacity={0.7} onPress={() => setIsOpen(true)}>
            <Emoji />
          </TouchableOpacity>
          <TextInput
            style={[styles.input, { textAlign: textRTLStyle }]}
            value={message}
            onChangeText={text => setMessage(text)}
            placeholder="Type here..."
            multiline
            placeholderTextColor={color.subtitle}
          />
          <Pressable
            activeOpacity={0.7}
            style={styles.mic}
            onPressIn={startRecognizing}
            onPressOut={stopRecognizing}>
            <Mic />
          </Pressable>
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Send />
          </TouchableOpacity>
        </View>
      </View>
      {isOpen && (
        <View>
          <EmojiPicker
            onEmojiSelected={handlePick}
            open={isOpen}
            onClose={() => setIsOpen(false)}
          />
        </View>
      )}
    </View>
  );
};

export default ChatScreen;
