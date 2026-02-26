import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Task } from '../types/Task';
import TaskInput from '../components/Taskinput';
import TaskItem from '../components/TaskItem';

export default function Home() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');

    // Estados para edição
    const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
    const [editingText, setEditingText] = useState('');

    // Adicionar nova tarefa
    const handleAddTask = (title: string) => {
        const newTask: Task = {
            id: Date.now().toString(),
            title,
            completed: false,
        };
        setTasks([...tasks, newTask]);
    };

    // Marcar tarefa como concluída/não concluída
    const handleToggleTask = (id: string) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    // Deletar tarefa
    const handleDeleteTask = (id: string) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    // Salvar edição
    const handleSaveEdit = (id: string) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, title: editingText } : task
        ));
        setEditingTaskId(null);
        setEditingText('');
    };

    // Filtrar tarefas
    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
    });

    // Contadores
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Minhas Tarefas</Text>
                <Text style={styles.counter}>
                    {completedTasks} de {totalTasks} concluídas
                </Text>

                {/* Botões de filtro */}
                <View style={styles.filterContainer}>
                    <TouchableOpacity
                        style={[styles.filterButton, filter === 'all' && styles.activeFilter]}
                        onPress={() => setFilter('all')}
                    >
                        <Text style={styles.filterText}>Todas</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.filterButton, filter === 'completed' && styles.activeFilter]}
                        onPress={() => setFilter('completed')}
                    >
                        <Text style={styles.filterText}>Concluídas</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.filterButton, filter === 'pending' && styles.activeFilter]}
                        onPress={() => setFilter('pending')}
                    >
                        <Text style={styles.filterText}>Pendentes</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Input para nova tarefa */}
            <TaskInput onAddTask={handleAddTask} />

            {/* Lista de tarefas */}
            <FlatList
                data={filteredTasks}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TaskItem
                        task={item}
                        onToggle={handleToggleTask}
                        onDelete={handleDeleteTask}
                        editingTaskId={editingTaskId}
                        setEditingTaskId={setEditingTaskId}
                        editingText={editingText}
                        setEditingText={setEditingText}
                        onSaveEdit={handleSaveEdit}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>
                            Nenhuma tarefa ainda.{'\n'}
                            Adicione uma para começar! 📝
                        </Text>
                    </View>
                }
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    header: {
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    counter: {
        fontSize: 16,
        color: '#666',
        marginBottom: 10,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        textAlign: 'center',
        lineHeight: 24,
    },
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    filterButton: {
        flex: 1,
        padding: 10,
        marginHorizontal: 5,
        backgroundColor: '#ddd',
        borderRadius: 8,
        alignItems: 'center',
    },
    activeFilter: {
        backgroundColor: '#4CAF50',
    },
    filterText: {
        color: '#333',
        fontWeight: 'bold',
    },
});