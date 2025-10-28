import { useState } from "react";
import { Image, StyleSheet, TextInput } from "react-native";
import QRCode from "react-native-qrcode-svg";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

const QRGenerationScreen = () => {
	const [inputText, setInputText] = useState("https://expo.dev");

	return (
		<ParallaxScrollView
			headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
			headerView={
				<ThemedView style={styles.headerView}>
					<ThemedText style={styles.headerTitle}>QR Generator</ThemedText>
				</ThemedView>
			}
			headerImage={
				<Image
					source={require("@/assets/images/partial-react-logo.png")}
					style={styles.reactLogo}
				/>
			}
		>
			<ThemedView style={styles.container}>
				<ThemedText style={styles.title}>Dynamic QR Code Generator</ThemedText>

				<TextInput
					style={styles.input}
					value={inputText}
					onChangeText={setInputText}
					placeholder="Enter text or URL for QR code..."
					// multiline
					textAlignVertical="top"
				/>

				<ThemedView style={styles.qrContainer}>
					<QRCode
						value={inputText || "Empty text"}
						size={200}
						color="black"
						backgroundColor="white"
					/>
				</ThemedView>

				<ThemedText style={styles.previewText}>
					QR Code Content: {inputText}
				</ThemedText>
			</ThemedView>
		</ParallaxScrollView>
	);
};

export default QRGenerationScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		padding: 20,
		gap: 20,
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 20,
		textAlign: "center",
	},
	input: {
		width: "100%",
		minHeight: 80,
		maxHeight: 120,
		borderWidth: 1,
		borderColor: "#ddd",
		borderRadius: 10,
		padding: 15,
		fontSize: 20,
		backgroundColor: "#fff",
		fontFamily: "JosefinSans_400Regular",
		textAlign: "center",
	},
	qrContainer: {
		alignItems: "center",
		justifyContent: "center",
		padding: 20,
		backgroundColor: "#fff",
		borderRadius: 15,
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 3.84,
		elevation: 5,
	},
	previewText: {
		fontSize: 14,
		textAlign: "center",
		fontStyle: "italic",
		opacity: 0.7,
		paddingHorizontal: 10,
	},
	headerView: {
		position: "absolute",

		left: 24,
		bottom: 24, // More space from bottom
		right: 24, // Add right constraint
		backgroundColor: "transparent",
		// Ensure text doesn't get cut
		minHeight: 50, // Minimum height for text
		textAlignVertical: "center",
	},
	headerTitle: {
		textTransform: "uppercase",
		fontSize: 30, // Reduced from 30 to prevent cutoff
		color: "white",
		fontWeight: "600",
		letterSpacing: 4, // Reduced from 8
		lineHeight: 30, // Add line height for better text rendering
		textAlign: "left",
		// Ensure text wraps if needed
		flexWrap: "wrap",
	},
	reactLogo: {
		height: 178,
		width: 290,
		bottom: 0,
		left: 0,
		position: "absolute",
	},
});
