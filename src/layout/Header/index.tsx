import StyledButton from "@/components/StyledButton";
import StyledText from "@/components/StyledText";
import { COLORS } from "@/constants/ui";
import { gatFullFormattedDate } from "@/helpers/date";
import { Todo } from "@/types/todo";
import * as Clipboard from 'expo-clipboard';
import React from "react";
import { Alert, StyleSheet, View } from "react-native";
// import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';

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

        if (shoppingList.length === 0) {
            Alert.alert('Нет покупок', 'Все товары уже куплены!');
            return;
        }

        await Clipboard.setStringAsync(`Список покупой из My buy:\n${shoppingList}`);

        Alert.alert('Готово', 'Список покупок скопирован!');
    };

    const handleExport = async () => {
        try {
            if (todos.length === 0) {
                Alert.alert('Список пуст', 'Нет товаров для экспорта');
                return;
            }

            const shoppingList = todos
                .filter((todo) => !todo.isCompleted)
                .map((todo) => ({
                    id: todo.id,
                    title: todo.title,
                    isCompleted: todo.isCompleted,
                }))

            if (shoppingList.length === 0) {
                Alert.alert('Нет покупок', 'Все товары уже куплены!');
                return;
            }

            const exportData = {
                app: 'my-buy',
                version: 1,
                exportedAt: new Date().toISOString(),
                todos: shoppingList,
            };

            const jsonString = JSON.stringify(exportData, null, 2);

            const currentDate = new Date()
            const currentDateString = [
                currentDate.getDate(),
                currentDate.getMonth() + 1,
                currentDate.getFullYear(),
                currentDate.getHours(),
                currentDate.getMinutes(),
                currentDate.getSeconds(),
            ].join('-');
            const fileUri = `${FileSystem.cacheDirectory}my-buy-list-${currentDateString}.json`;

            await FileSystem.writeAsStringAsync(fileUri, jsonString, {
                encoding: FileSystem.EncodingType.UTF8,
            });

            const isAvailable = await Sharing.isAvailableAsync();

            if (!isAvailable) {
                Alert.alert('Ошибка', 'Отправка файлов недоступна на устройстве');
                return;
            }

            await Sharing.shareAsync(fileUri, {
                mimeType: 'application/json',
                dialogTitle: 'Поделиться списком покупок',
                UTI: 'public.json',
            });

        } catch (error) {
            console.error('Export error:', error);
            Alert.alert('Ошибка', 'Не удалось экспортировать список');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerMainContent}>
                <StyledText variant="title">My buy</StyledText>
                <StyledText variant="subTitle">{formattedDateNow}</StyledText>
            </View>
            <View style={styles.blockCopy}>
                <StyledText>Completed: {completedTodos} / {totalTodos}</StyledText>
                <View style={styles.buttons}>
                    <StyledButton icon="copy-outline" size="small" onPress={handleCopy} />
                    <StyledButton icon="share-outline" size="small" onPress={handleExport} />
                    {/* <StyledButton icon="download-outline" size="small" onPress={() => { }} /> */}
                </View>
            </View>

        </View >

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
    },
    buttons: {
        flexDirection: "row",
        gap: 5,
    }
})

export default Header;

