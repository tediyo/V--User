import { StyleSheet } from 'react-native';
import { fontSizes, windowHeight, windowWidth } from '../../themes/appConstant';
import color from '../../themes/appColors';
import { commonStyles } from '../../styles/commonStyle';
import { external } from '../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: windowHeight(9),
    paddingHorizontal: windowWidth(12)
  },
  messageContainer: {
    // borderRadius: 10,
    padding: 8,
    marginBottom: windowHeight(9),
    maxWidth: '80%',
  },
  senderMessage: {
    alignSelf: 'flex-end',
    backgroundColor: color.buttonBg,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  receiverMessage: {
    alignSelf: 'flex-start',
    backgroundColor: color.whiteColor,
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderTopRightRadius: 8,
    marginHorizontal: windowWidth(40),
  },
  receiverMessage1: {
    alignSelf: 'flex-start',
    backgroundColor: color.whiteColor,
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderTopRightRadius: 8,
  },
  messageText: {
    ...commonStyles.regularText,
    fontSize: fontSizes.FONT17,
  },
  messageTextReceive: {
    ...commonStyles.regularText,
    fontSize: fontSizes.FONT17,
    color: color.whiteColor,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: windowHeight(20),
    paddingHorizontal: windowHeight(14),
  },
  input: {
    ...commonStyles.mediumTextBlack12,
    width: '70%',
  },
  sendButton: {
    width: windowWidth(42),
    height: windowHeight(28),
    backgroundColor: color.buttonBg,
    borderRadius: windowHeight(6),
    alignItems: 'center',
    justifyContent: 'center',
  },
  mic: {
    marginHorizontal: windowWidth(6)
  },
  backButton: {
    width: windowHeight(30),
    height: windowHeight(30),
    backgroundColor: color.lightGray,
    // borderColor: color.primaryGray,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: windowHeight(6),
    borderWidth: 1
  },
  view_Main: {
    ...external.ai_center,
    ...external.ph_20,
    height: '11%',
  },
  textInputView: {
    height: windowHeight(40),
    elevation: 1,
    width: '100%',
    borderRadius: windowHeight(6),
    alignItems: 'center',
    paddingHorizontal: windowWidth(4),
  },
  templetionStyle: {
    ...commonStyles.mediumTextBlack12,
    fontSize: fontSizes.FONT19,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    marginTop: windowHeight(65),
    marginHorizontal: windowWidth(20)
  },
  modalSub: {
    width: windowWidth(150),
    backgroundColor: color.whiteColor,
    borderRadius: 10,
    shadowColor: color.primaryText,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
    paddingVetical: windowHeight(5),
    paddingHorizontal: windowWidth(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTextView: {
    paddingVertical: windowHeight(12),
    paddingHorizontal: windowWidth(10),
  },
  modalText: {
    color: color.primaryText
  },
  modalBorder: {
    borderBottomWidth: 1,
    borderColor: color.border,
    width: '100%',
  },
  receiverImage: {
    height: windowHeight(22),
    width: windowWidth(34),
    position: 'absolute',
    bottom: windowHeight(8)
  }
});
export { styles };

