import NetInfo from "@react-native-community/netinfo";

export const subscribeNetwork = (setIsOnline) => {
  return NetInfo.addEventListener(state => {
    setIsOnline(state.isConnected);
  });
};