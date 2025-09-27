import React, { useState, useRef } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
  Platform,
} from "react-native";
import { WebView } from "react-native-webview";
import Ionicons from "@expo/vector-icons/Ionicons";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

const editorHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.9/codemirror.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.9/theme/dracula.min.css">
  <style>
    body { margin: 0; height: 100vh; background: #282A36; }
    .CodeMirror { height: 100%; font-size: 16px; }
  </style>
</head>
<body>
  <textarea id="editor"></textarea>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.9/codemirror.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.9/mode/python/python.min.js"></script>
  <script>
    const editor = CodeMirror.fromTextArea(document.getElementById('editor'), {
      lineNumbers: true,
      mode: 'python',
      theme: 'dracula',
      indentUnit: 4,
      autofocus: true
    });
    editor.setValue("print('Hello, World!')");
    editor.on('change', () => {
      window.ReactNativeWebView.postMessage(editor.getValue());
    });
    setTimeout(() => window.ReactNativeWebView.postMessage(editor.getValue()), 100);
  </script>
</body>
</html>
`;

export default function PythonRunnerScreen({
  navigation,
}: {
  navigation: any;
}) {
  const [code, setCode] = useState<string>("print('Hello, World!')");
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const webviewRef = useRef<WebView>(null);

  const runCode = async () => {
    setLoading(true);
    setOutput("");
    try {
      const response = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: "python3",
          version: "3.10.0",
          files: [{ name: "main.py", content: code }],
        }),
      });
      const result = await response.json();
      setOutput((result.run.stdout || "") + (result.run.stderr || ""));
    } catch (err: any) {
      setOutput(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Python Runner</Text>
      </View>

      <Text style={styles.label}>Nhập code Python:</Text>
      <View style={styles.editorContainer}>
        <WebView
          ref={webviewRef}
          originWhitelist={["*"]}
          source={{ html: editorHtml }}
          onMessage={(event) => setCode(event.nativeEvent.data)}
          javaScriptEnabled
          style={styles.webview}
          automaticallyAdjustContentInsets={false}
          scrollEnabled={false}
        />
      </View>

      <TouchableOpacity
        style={styles.runButton}
        onPress={runCode}
        disabled={loading}
      >
        <Text style={styles.runButtonText}>Chạy code</Text>
      </TouchableOpacity>
      {loading && <ActivityIndicator style={styles.loader} />}

      <Text style={styles.label}>Kết quả:</Text>
      <ScrollView style={styles.outputContainer}>
        <Text style={styles.outputText}>{output}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f3f5" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    elevation: 2,
  },
  backButton: { marginRight: 16 },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#333" },
  label: { fontSize: 16, fontWeight: "600", marginLeft: 16, marginTop: 16 },
  editorContainer: {
    height: SCREEN_HEIGHT * 0.3,
    borderRadius: 8,
    overflow: "hidden",
    marginHorizontal: 16,
    marginTop: 8,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: { elevation: 3 },
    }),
  },
  webview: { backgroundColor: "transparent" },
  runButton: {
    backgroundColor: "#3B82F6",
    margin: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  runButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  loader: { marginVertical: 16 },
  outputContainer: {
    flex: 1,
    margin: 16,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
  },
  outputText: {
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    fontSize: 14,
  },
});
