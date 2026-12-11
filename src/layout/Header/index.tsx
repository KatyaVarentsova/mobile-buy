import StyledButton from "@/components/StyledButton";
import StyledText from "@/components/StyledText";
import { COLORS } from "@/constants/ui";
import { gatFullFormattedDate } from "@/helpers/date";
import { Todo } from "@/types/todo";
import * as Clipboard from 'expo-clipboard';
import React from "react";
import { Alert, StyleSheet, View } from "react-native";

type HeaderProps = {
    todos: Todo[];
}

const Header: React.FC<HeaderProps> = ({ todos }) => {
    const formattedDateNow = gatFullFormattedDate(new Date());
    const totalTodos = todos.length;
    const completedTodos = todos.filter((todo) => todo.isCompleted).length;

    const handleCopy = async () => {
        if (todos.length === 0) {
            Alert.alert('Список пуст', 'Нет покупок для копирования');
            return;
        }

        const shoppingList = todos
            .filter((todo) => !todo.isCompleted)
            .map((todo) => `— ${todo.title}`)
            .join('\n');

        if (!shoppingList) {
            Alert.alert('Нет покупок', 'Все товары уже куплены!');
            return;
        }

        await Clipboard.setStringAsync(`Список покупой из My buy:\n${shoppingList}`);

        Alert.alert('Готово', 'Список покупок скопирован!');
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerMainContent}>
                <StyledText variant="title">My buy</StyledText>
                <StyledText variant="subTitle">{formattedDateNow}</StyledText>
            </View>
            <View style={styles.blockCopy}>
                <StyledText>Completed: {completedTodos} / {totalTodos}</StyledText>
                <View>
                    <StyledButton icon="copy-outline" size="small" onPress={handleCopy} />

                </View>
            </View>

        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 80,
        paddingBottom: 15,
        paddingHorizontal: 20,
        backgroundColor: COLORS.SECONDARY_BACKGROUND,
    },
    headerMainContent: {
        marginBottom: 20,
        justifyContent: "center",
        alignItems: "center",
        gap: 5,
    },
    blockCopy: {
        flexDirection: "row",
        alignContent: "center",
        justifyContent: "space-between",
        alignItems: "center",
    }
})

export default Header;

