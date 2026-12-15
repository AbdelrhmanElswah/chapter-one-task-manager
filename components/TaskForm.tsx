import { useRef, useState, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CATEGORIES, PRIORITIES } from '../constants/options';
import { layout, radius, spacing, typography } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import { formatDate } from '../lib/dates';
import { DESCRIPTION_MAX_LENGTH, TITLE_MAX_LENGTH, validateTitle } from '../lib/tasks';
import { getTextDirection } from '../lib/textDirection';
import type { Task, TaskDraft } from '../types/task';
import { AppText } from './AppText';
import { Button } from './Button';
import { Chip } from './Chip';
import { DueDateField } from './DueDateField';

const EMPTY_DRAFT: TaskDraft = {
  title: '',
  description: '',
  priority: 'medium',
  category: 'personal',
  dueDate: null,
};

type Props = {
  /** The task to edit, or null to create one. */
  task: Task | null;
  onSubmit: (draft: TaskDraft) => void;
  onCancel: () => void;
};

export function TaskForm({ task, onSubmit, onCancel }: Props) {
  const colors = useColors();
  const [draft, setDraft] = useState<TaskDraft>(task ?? EMPTY_DRAFT);
  const [error, setError] = useState<string | null>(null);
  const isSubmitted = useRef(false);

  const change = (changes: Partial<TaskDraft>) =>
    setDraft((current) => ({ ...current, ...changes }));

  const submit = () => {
    // The form stays on screen while it slides away, so a second tap must do nothing.
    if (isSubmitted.current) return;
    const titleError = validateTitle(draft.title);
    setError(titleError);
    if (titleError) return;
    isSubmitted.current = true;
    const { title, description, priority, category, dueDate } = draft;
    onSubmit({ title, description, priority, category, dueDate });
  };

  const inputStyle = [
    styles.input,
    { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text },
  ];

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView behavior="padding" style={styles.content}>
        <View style={styles.header}>
          <Pressable
            style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}
            onPress={onCancel}
            accessibilityRole="button"
          >
            <AppText variant="bodyStrong" color="textMuted">
              Cancel
            </AppText>
          </Pressable>
          <Button label={task ? 'Save' : 'Add task'} onPress={submit} />
        </View>
        <ScrollView contentContainerStyle={styles.fields} keyboardShouldPersistTaps="handled">
          <AppText variant="heading" accessibilityRole="header">
            {task ? 'Edit task' : 'New task'}
          </AppText>
          <Field label="Title">
            <TextInput
              style={[
                inputStyle,
                error && { borderColor: colors.danger },
                draft.title ? getTextDirection(draft.title) : null,
              ]}
              value={draft.title}
              onChangeText={(title) => {
                change({ title });
                setError(null);
              }}
              onSubmitEditing={submit}
              submitBehavior="submit"
              autoFocus={!task}
              maxLength={TITLE_MAX_LENGTH}
              returnKeyType="done"
              placeholder="What needs to be done?"
              placeholderTextColor={colors.textMuted}
              accessibilityLabel="Title"
            />
            {error && (
              <AppText variant="caption" color="danger" accessibilityRole="alert">
                {error}
              </AppText>
            )}
          </Field>
          <Field label="Description (optional)">
            <TextInput
              style={[
                inputStyle,
                styles.multiline,
                draft.description ? getTextDirection(draft.description) : null,
              ]}
              value={draft.description}
              onChangeText={(description) => change({ description })}
              multiline
              maxLength={DESCRIPTION_MAX_LENGTH}
              placeholder="Add details"
              placeholderTextColor={colors.textMuted}
              accessibilityLabel="Description"
            />
          </Field>
          <Field label="Priority">
            <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel="Priority">
              {PRIORITIES.map(({ value, label }) => (
                <Chip
                  key={value}
                  role="radio"
                  icon="flag"
                  label={label}
                  selected={value === draft.priority}
                  onPress={() => change({ priority: value })}
                />
              ))}
            </View>
          </Field>
          <Field label="Category">
            <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel="Category">
              {CATEGORIES.map(({ value, label, icon }) => (
                <Chip
                  key={value}
                  role="radio"
                  icon={icon}
                  label={label}
                  selected={value === draft.category}
                  onPress={() => change({ category: value })}
                />
              ))}
            </View>
          </Field>
          <Field label="Due date">
            <DueDateField value={draft.dueDate} onChange={(dueDate) => change({ dueDate })} />
          </Field>
          {task && (
            <AppText variant="caption" color="textMuted">
              Created {formatDate(new Date(task.createdAt))}
            </AppText>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.field}>
      <AppText variant="label">{label}</AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, width: '100%', maxWidth: layout.maxWidth, alignSelf: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  cancel: { minHeight: layout.touchTarget, justifyContent: 'center', paddingEnd: spacing.lg },
  pressed: { opacity: 0.6 },
  fields: {
    gap: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  field: { gap: spacing.sm },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: typography.bodyStrong.fontSize,
  },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
