import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { useColors } from '../hooks/useColors';

type Props = {
  onAdd: (title: string) => void;
};

export function TaskInput({ onAdd }: Props) {
  const colors = useColors();
  const [title, setTitle] = useState('');
  const isEmpty = !title.trim();

  const submit = () => {
    if (isEmpty) return;
    onAdd(title);
    setTitle('');
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={[
          styles.input,
          { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text },
        ]}
        value={title}
        onChangeText={setTitle}
        onSubmitEditing={submit}
        submitBehavior="submit"
        returnKeyType="done"
        placeholder="Add a new task"
        placeholderTextColor={colors.textMuted}
        accessibilityLabel="Task description"
      />
      <Pressable
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: colors.primary, opacity: isEmpty ? 0.4 : pressed ? 0.8 : 1 },
        ]}
        onPress={submit}
        disabled={isEmpty}
        accessibilityRole="button"
        accessibilityLabel="Add task"
      >
        <Text style={[styles.buttonText, { color: colors.onPrimary }]}>Add</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 50,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  button: {
    minHeight: 50,
    borderRadius: 14,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { fontSize: 16, fontWeight: '600' },
});
