import { FC } from 'react';
import { Pressable, StyleSheet, Text } from "react-native";

import type { QuestionStatus } from '@/types/main';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type Props = {
  onPress: () => void;
  children: string;
  status: QuestionStatus;
};

const Button: FC<Props> = ({ onPress, children, status = 'locked' }) => {
  const icons: Record<QuestionStatus, keyof typeof MaterialIcons.glyphMap> = {
    locked: 'lock',
    done: 'done',
    active: 'play-arrow',
  };

  const statusColors = {
    'done': {
      backgroundColor: '#34C759',
      textColor: '#FFFFFF',
    },
    'active':{
      backgroundColor: '#007AFF',
      textColor: '#FFFFFF',
    },
    'locked': {
      backgroundColor: '#D1D1D6',
      textColor: '#8E8E93',
    },
  };

  const colors = statusColors[status];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: colors.backgroundColor,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled: status === 'locked' }}
      accessibilityLabel={`${children}, статус: ${status === 'done' ? 'выполнено' : status === 'active' ? 'активно' : 'заблокировано'}`}
    >
      <Text style={[styles.text, { color: colors.textColor }]}>{children}</Text>
      <MaterialIcons name={icons[status]} size={20} color={colors.textColor} />
    </Pressable>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 60,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  text: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
    letterSpacing: 0.3,
  },
});


