import { Todo } from "@/types/todo";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import TodoItem from "../TodoItem";

type TodoListProps = {
    todos: Todo[];
    onCheckTodo: (id: Todo["id"]) => void;
    onDeleteTodo: (id: Todo["id"]) => void;
    onUpdateTodoTitle: (id: Todo["id"], title: Todo["title"]) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onCheckTodo, onDeleteTodo, onUpdateTodoTitle }) => {
    return (
        <View style={styles.container}>
            <FlatList
                data={todos}
                keyExtractor={(todo) => todo.id.toString()}
                renderItem={({ item }) =>
                    <TodoItem
                        id={item.id}
                        title={item.title}
                        isCompleted={item.isCompleted}
                        onCheck={onCheckTodo}
                        onDelete={onDeleteTodo}
                        onUpdateTitle={onUpdateTodoTitle}
                    />}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default TodoList;
