import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, BackHandler, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { activeTab, APP_USER_AGENT, destinationFor, getStoreOrigin, tabs } from './storeNavigation';

const origin = getStoreOrigin(process.env.EXPO_PUBLIC_STORE_URL, { allowLocalHttp: __DEV__ });

function StoreApp() {
  const webview = useRef(null);
  const canGoBack = useRef(false);
  const [selected, setSelected] = useState('/');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!canGoBack.current || !webview.current) return false;
      webview.current.goBack();
      return true;
    });
    return () => listener.remove();
  }, []);

  const openExternal = (url) => {
    if (destinationFor(url, origin) !== 'external') return;
    Linking.openURL(url).catch(() => Alert.alert('Could not open link', 'Try opening the link from your browser.'));
  };

  const openTab = (path) => {
    const address = JSON.stringify(new URL(path, origin).href);
    setFailed(false);
    webview.current?.injectJavaScript(`window.location.assign(${address}); true;`);
  };

  if (!origin) {
    return (
      <View style={styles.message}>
        <Text style={styles.title}>MN Store setup</Text>
        <Text style={styles.body}>{__DEV__
          ? 'Set EXPO_PUBLIC_STORE_URL to your store address, such as http://10.0.2.2:5174 for the Android emulator.'
          : 'Set EXPO_PUBLIC_STORE_URL to your MN Store HTTPS address, then rebuild the app.'}</Text>
      </View>
    );
  }

  return (
    <>
      <WebView
        ref={webview}
        source={{ uri: origin }}
        applicationNameForUserAgent={APP_USER_AGENT}
        originWhitelist={['*']}
        onShouldStartLoadWithRequest={({ url, navigationType, isTopFrame }) => {
          if (isTopFrame === false) return false;
          const destination = destinationFor(url, origin);
          if (destination === 'external' && navigationType === 'click') openExternal(url);
          return destination === 'store';
        }}
        onOpenWindow={({ nativeEvent }) => openExternal(nativeEvent.targetUrl)}
        setSupportMultipleWindows
        allowsBackForwardNavigationGestures
        mixedContentMode="never"
        allowFileAccess={false}
        thirdPartyCookiesEnabled={false}
        startInLoadingState
        renderLoading={() => <View style={styles.loading}><ActivityIndicator color="#24744D" /></View>}
        onNavigationStateChange={({ url, canGoBack: available }) => {
          canGoBack.current = available;
          if (destinationFor(url, origin) === 'store') setSelected(activeTab(url));
        }}
        onLoadStart={() => setFailed(false)}
        onError={() => setFailed(true)}
        onHttpError={({ nativeEvent }) => {
          if (nativeEvent.url === origin || nativeEvent.url === `${origin}/`) setFailed(true);
        }}
        style={styles.web}
      />
      {failed && (
        <View style={styles.error}>
          <Text style={styles.body}>MN Store could not load. Check your connection and try again.</Text>
          <Pressable accessibilityRole="button" onPress={() => { setFailed(false); webview.current?.reload(); }}>
            <Text style={styles.retry}>Try again</Text>
          </Pressable>
        </View>
      )}
      <View style={styles.tabs}>
        {tabs.map(({ label, path }) => (
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: selected === path }}
            key={path}
            onPress={() => openTab(path)}
            style={[styles.tab, selected === path && styles.activeTab]}
          >
            <Text style={[styles.tabText, selected === path && styles.selected]}>{label}</Text>
          </Pressable>
        ))}
      </View>
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.shell}>
        <StoreApp />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  shell: { flex: 1, backgroundColor: '#14392A' },
  web: { flex: 1, backgroundColor: '#F5F8F2' },
  loading: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', backgroundColor: '#F5F8F2' },
  message: { flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: '#F5F8F2' },
  title: { fontSize: 24, fontWeight: '700', color: '#14392A' },
  body: { color: '#14392A', fontSize: 15 },
  error: { backgroundColor: '#FFF7E6', padding: 16, gap: 6 },
  retry: { color: '#24744D', fontWeight: '700', paddingVertical: 8 },
  tabs: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#D8E5DB' },
  tab: { flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center', borderTopWidth: 3, borderColor: 'transparent' },
  activeTab: { borderColor: '#24744D', backgroundColor: '#F5F8F2' },
  tabText: { color: '#506759', fontWeight: '600' },
  selected: { color: '#14392A', fontWeight: '700' },
});
