import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Task } from '../types/Task';

type TaskItemProps = {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    editingTaskId: string | null;
    setEditingTaskId: (id: string | null) => void;
    editingText: string;
    setEditingText: (text: string) => void;
    onSaveEdit: (id: string) => void;
};

export default function TaskItem({
    task,
    onToggle,
    onDelete,
    editingTaskId,
    setEditingTaskId,
    editingText,
    setEditingText,
    onSaveEdit
}: TaskItemProps) {
    return (
        <View style={styles.container}>
            {/* Checkbox simples */}
            <TouchableOpacity onPress={() => onToggle(task.id)}>
                <Text style={styles.checkbox}>{task.completed ? '✅' : '⬜'}</Text>
            </TouchableOpacity>

            {/* Título ou TextInput para editar */}
            {editingTaskId === task.id ? (
                <TextInput
                    value={editingText}
                    onChangeText={setEditingText}
                    onSubmitEditing={() => onSaveEdit(task.id)}
                    style={styles.inputEdit}
                    autoFocus
                />
            ) : (
                <Text style={[styles.title, task.completed && styles.completed]}>
                    {task.title}
                </Text>
            )}

            {/* Botões */}
            <View style={styles.buttons}>
                <TouchableOpacity
                    onPress={() => {
                        setEditingTaskId(task.id);
                        setEditingText(task.title);
                    }}
                >
                    <Text style={styles.edit}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onDelete(task.id)}>
                    <Text style={styles.delete}>🗑️</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 5,
        backgroundColor: '#fff',
        borderRadius: 8,
        marginBottom: 8,
    },
    checkbox: {
        fontSize: 24,
        marginRight: 10,
    },
    title: {
        flex: 1,
        fontSize: 16,
    },
    completed: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    buttons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    edit: {
        color: 'blue',
        marginRight: 10,
    },
    delete: {
        fontSize: 18,
    },
    inputEdit: {
        flex: 1,
        borderBottomWidth: 1,
        borderColor: '#ccc',
        padding: 4,
    },
});