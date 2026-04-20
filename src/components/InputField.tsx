import React, { forwardRef } from 'react';
import {
  KeyboardTypeOptions,
  NativeSyntheticEvent,
  ReturnKeyTypeOptions,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextInputSubmitEditingEventData,
  View,
} from 'react-native';
import { COLORS } from '../constants/colors';

interface Props {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  hint?: string;
  onSubmitEditing?: (e: NativeSyntheticEvent<TextInputSubmitEditingEventData>) => void;
  returnKeyType?: ReturnKeyTypeOptions;
}

export const InputField = forwardRef<TextInput, Props>(function InputField(
  { label, value, onChangeText, placeholder, keyboardType, hint, onSubmitEditing, returnKeyType },
  ref
) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        ref={ref}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        onSubmitEditing={onSubmitEditing}
        returnKeyType={returnKeyType}
        placeholderTextColor={COLORS.muted}
      />
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  label: {
    marginBottom: 6,
    fontWeight: '700',
    color: '#355141',
  },
  input: {
    borderWidth: 1,
    borderColor: '#c7d7cd',
    backgroundColor: '#fff',
    color: COLORS.text,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  hint: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 12,
  },
});
