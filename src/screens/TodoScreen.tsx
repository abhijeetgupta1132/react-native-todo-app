import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

/**
 * Task type definition (TypeScript)
 */
type Task = {
  id: string;
  title: string;
  description: string;
  dateTime: string;
  deadline: string;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
};

const TodoScreen = () => {
  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [deadline, setDeadline] = useState('');
  const [priority, setPriority] =
    useState<'Low' | 'Medium' | 'High'>('Low');

  // Task list state
  const [tasks, setTasks] = useState<Task[]>([]);

  /**
   * Add new task
   */
  const addTask = () => {
    if (!title.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      dateTime,
      deadline,
      priority,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    // Clear inputs
    setTitle('');
    setDescription('');
    setDateTime('');
    setDeadline('');
    setPriority('Low');
  };

  /**
   * Mark task as completed
   */
  const toggleTask = (id: string) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  /**
   * Delete task
   */
  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My To-Do List</Text>

      {/* INPUTS */}
      <TextInput
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />

      <TextInput
        placeholder="Date & Time (e.g. 11 Feb 10:00 AM)"
        value={dateTime}
        onChangeText={setDateTime}
        style={styles.input}
      />

      <TextInput
        placeholder="Deadline (e.g. 12 Feb)"
        value={deadline}
        onChangeText={setDeadline}
        style={styles.input}
      />

      <TextInput
        placeholder="Priority (Low / Medium / High)"
        value={priority}
        onChangeText={text =>
          setPriority(text as 'Low' | 'Medium' | 'High')
        }
        style={styles.input}
      />

      {/* ADD BUTTON */}
      <TouchableOpacity style={styles.addButton} onPress={addTask}>
        <Text style={styles.addButtonText}>Add Task</Text>
      </TouchableOpacity>

      {/* TASK LIST */}
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskCard}>
            {/* Mark completed */}
            <TouchableOpacity onPress={() => toggleTask(item.id)}>
              <Text
                style={[
                  styles.taskTitle,
                  item.completed && styles.completedText,
                ]}
              >
                {item.completed ? '✔ ' : ''}
                {item.title}
              </Text>
            </TouchableOpacity>

            <Text style={styles.meta}>📝 {item.description}</Text>
            <Text style={styles.meta}>⏰ {item.dateTime}</Text>
            <Text style={styles.meta}>📅 {item.deadline}</Text>
            <Text style={styles.meta}>
              ⚡ Priority: {item.priority}
            </Text>

            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.delete}>❌ Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default TodoScreen;

/**
 * Styles
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  taskCard: {
    backgroundColor: '#f9f9f9',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  meta: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
  delete: {
    color: 'red',
    marginTop: 6,
    fontWeight: 'bold',
  },
});
