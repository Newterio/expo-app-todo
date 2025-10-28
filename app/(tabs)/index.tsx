import { EvilIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useNavigation } from "expo-router";
import { useState } from "react";
import { Button, Platform, StyleSheet, TextInput } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import IOSButton from "@/components/ios-button";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { addTodo } from "@/store/features/todos/todosSlice";
import type { RootState } from "@/store/store";

export const generateId = () =>
	`${Date.now()}-${Math.floor(Math.random() * 1000)}`;

export default function HomeScreen() {
	const [inputValue, setInputValue] = useState("");

	const todos = useSelector((state: RootState) => state.todos.todos);
	const dispatch = useDispatch();

	const navigation = useNavigation();

	const handleAddTodo = () => {
		dispatch(
			addTodo({
				id: generateId(),
				title: inputValue,
			}),
		);

		setInputValue("");

		navigation.goBack();
	};

	return (
		<ParallaxScrollView
			headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
			headerView={
				<ThemedView style={styles.headerView}>
					<ThemedText style={styles.headerTitle}>Todo</ThemedText>
				</ThemedView>
			}
			headerImage={
				<Image
					source={require("@/assets/images/partial-react-logo.png")}
					style={styles.reactLogo}
				/>
			}
		>
			<ThemedView style={styles.titleContainer}>
				<TextInput
					style={styles.input}
					value={inputValue}
					onChangeText={(v) => {
						setInputValue(v);
					}}
				/>
			</ThemedView>
			<ThemedView style={styles.stepContainer}>
				{Platform.OS === "ios" ? (
					<IOSButton
						title="IOS Button Create Todo"
						onPress={() => {
							handleAddTodo();
						}}
					/>
				) : (
					<Button
						title="Create Todo"
						onPress={() => {
							handleAddTodo();
						}}
					/>
				)}
			</ThemedView>
			<ThemedView style={styles.stepContainer}>
				{todos.map((todo) => (
					<Item key={todo.id} title={todo.title} />
				))}
			</ThemedView>
			{/* <TouchableOpacity
				style={styles.fab}
				onPress={() => {}}
				activeOpacity={0.8}
			>
				<EvilIcons name="plus" size={32} color="white" />
			</TouchableOpacity> */}
		</ParallaxScrollView>
	);
}

const Item = ({ title }: { title: string }) => (
	<ThemedView style={styles.item}>
		<ThemedText style={styles.itemTitle}>{title}</ThemedText>
		<ThemedText>
			<EvilIcons name="close" size={32} />
		</ThemedText>
	</ThemedView>
);

const styles = StyleSheet.create({
	titleContainer: {
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
	},
	stepContainer: {
		gap: 8,
		marginBottom: 8,
	},
	reactLogo: {
		height: 178,
		width: 290,
		bottom: 0,
		left: 0,
		position: "absolute",
	},
	headerView: {
		position: "absolute",
		left: 24,
		bottom: 24, // More space from bottom
		right: 24, // Add right constraint
		backgroundColor: "transparent",
		// Ensure text doesn't get cut
		minHeight: 50, // Minimum height for text
	},
	input: {
		height: 60,
		width: "100%",
		marginVertical: 12,
		paddingHorizontal: 10,
		fontFamily: "JosefinSans_400Regular",
		fontSize: 20,
		backgroundColor: "#fff",
		borderRadius: 5,
		borderWidth: 1,
		borderColor: "#ddd",
	},
	item: {
		padding: 20,
		marginVertical: 8,
		// marginHorizontal: 16,
		display: "flex",
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		borderBottomWidth: 1,
	},
	itemTitle: {
		fontSize: 24,
		fontFamily: "JosefinSans_400Regular",
	},
	backgroundImage: {
		...StyleSheet.absoluteFillObject,
		width: "100%",
		backgroundColor: "red",
	},
	// imageWrapper: {
	//   ...StyleSheet.absoluteFill,
	//   width: "100%",
	//   backgroundColor: 'red'
	// },
	scrollViewContainer: {
		flex: 1,
		padding: 16,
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
	listContainer: {
		backgroundColor: "#fff",
		borderRadius: 5,
		marginTop: 16,
	},
	fab: {
		position: "absolute",
		bottom: 30,
		right: 30,
		width: 60,
		height: 60,
		borderRadius: 30,
		backgroundColor: "#007AFF",
		justifyContent: "center",
		alignItems: "center",
		elevation: 8, // Android shadow
		shadowColor: "#000", // iOS shadow
		shadowOffset: {
			width: 0,
			height: 4,
		},
		shadowOpacity: 0.3,
		shadowRadius: 4.65,
	},
});
