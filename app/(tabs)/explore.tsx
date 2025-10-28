import { MaterialIcons } from "@expo/vector-icons";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
	Button,
	Modal,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { useDispatch } from "react-redux";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColorScheme } from "@/hooks/use-color-scheme.web";
import { addTodo } from "@/store/features/todos/todosSlice";
import { generateId } from ".";

export default function TabTwoScreen() {
	const [permission, requestPermission] = useCameraPermissions();
	const [scannedValue, setScannedValue] = useState<string | null>(null);
	const [enableTorch, setEnableTorch] = useState(false);
	const [isCameraActive, setIsCameraActive] = useState(true);

	const dispatch = useDispatch();

	const colorScheme = useColorScheme();

	const router = useRouter();

	if (!permission) {
		// Camera permissions are still loading.
		return <View />;
	}

	if (!permission.granted) {
		// Camera permissions are not granted yet.
		return (
			<View style={styles.container}>
				<Text style={styles.message}>
					We need your permission to show the camera
				</Text>
				<Button onPress={requestPermission} title="grant permission" />
			</View>
		);
	}

	function toggleTorch() {
		setEnableTorch((current) => !current);
	}

	function handleBarCodeScanned({
		type,
		data,
	}: {
		type: string;
		data: string;
	}) {
		if (scannedValue) {
			return;
		}

		console.log(
			`Bar code with type ${type} and data ${data} has been scanned!`,
		);
		setScannedValue(data);
		setIsCameraActive(false);

		Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

		dispatch(addTodo({ id: generateId(), title: data }));

		router.push("/");

		setTimeout(() => {
			setIsCameraActive(true);
			setScannedValue(null);
		}, 5000);
	}

	return (
		<>
			<ParallaxScrollView
				headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
				headerImage={
					<IconSymbol
						size={310}
						color="#808080"
						name="chevron.left.forwardslash.chevron.right"
						style={styles.headerImage}
					/>
				}
			>
				<ThemedView style={styles.cameraContainer}>
					<CameraView
						active={isCameraActive}
						enableTorch={enableTorch}
						style={styles.camera}
						onBarcodeScanned={handleBarCodeScanned}
						barcodeScannerSettings={{
							barcodeTypes: ["qr"],
						}}
					/>
					<ThemedView style={styles.buttonContainer}>
						<TouchableOpacity
							style={{
								...styles.button,
								backgroundColor: colorScheme === "dark" ? "#fff" : "#000",
							}}
							onPress={toggleTorch}
						>
							<MaterialIcons
								name="flash-on"
								size={24}
								color={colorScheme === "dark" ? "#000" : "#fff"}
							/>
						</TouchableOpacity>
					</ThemedView>
				</ThemedView>
			</ParallaxScrollView>
			<Modal
				visible={!!scannedValue}
				transparent
				animationType="slide"
				onRequestClose={() => setScannedValue(null)}
			>
				<View style={styles.modalContainer}>
					<View style={styles.modalContent}>
						<Text style={styles.modalText}>QR Detected:</Text>
						<Text style={styles.modalValue}>{scannedValue}</Text>
						<Button title="Close" onPress={() => setScannedValue(null)} />
					</View>
				</View>
			</Modal>
		</>
	);
}

const styles = StyleSheet.create({
	headerImage: {
		color: "#808080",
		bottom: -90,
		left: -35,
		position: "absolute",
	},
	titleContainer: {
		flexDirection: "row",
		gap: 8,
	},
	container: {
		flex: 1,
		justifyContent: "center",
	},
	message: {
		textAlign: "center",
		paddingBottom: 10,
	},
	cameraContainer: {
		// flex: ,
		height: "80%",
		borderRadius: 12,
		position: "relative",
	},
	camera: {
		height: "100%",
		borderRadius: 12,
	},
	buttonContainer: {
		position: "absolute",
		bottom: 16,
		flexDirection: "row",
		backgroundColor: "transparent",
		width: "100%",
		// paddingHorizontal: 64,
		justifyContent: "center",
	},
	button: {
		// flex: 1,
		alignItems: "center",
		borderWidth: 1,
		borderRadius: "50%",
		padding: 12,
	},
	text: {
		fontSize: 24,
		fontWeight: "bold",
	},
	modalContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "rgba(0,0,0,0.5)",
	},
	modalContent: {
		backgroundColor: "white",
		padding: 24,
		borderRadius: 12,
		alignItems: "center",
		minWidth: 250,
	},
	modalText: {
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: 8,
	},
	modalValue: {
		fontSize: 16,
		marginBottom: 16,
		textAlign: "center",
	},
});
