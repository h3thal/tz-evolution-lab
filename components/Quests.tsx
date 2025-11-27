import { FC, useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";

import { QuestionItem, QuestionStatus } from "@/types/main";

import { getData } from "@/utils/api";
import Button from "./Button";

const Quests: FC = () => {
  const [quests, setQuests] = useState<QuestionItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const questButtonHandler = useCallback((status: QuestionStatus) => {
    if (status === 'active') console.log('Start lesson');
    if (status === 'locked') Alert.alert('Урок закрыт', 'Этот урок еще не доступен');
  },[]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getData();
        setQuests(res);
        setError(null);
      } catch (err) {
        setError('Failed to load quests. Please try again later.');
        console.error('Error fetching quests:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Загрузка заданий...</Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </View>
    );
  }

  if (quests.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.emptyText}>Нет доступных заданий</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Задания</Text>
      <View style={styles.list}>
        {quests.map(quest => (
          <Button key={quest.id} onPress={() => questButtonHandler(quest.status)} status={quest.status}>
            {quest.title}
          </Button>
        ))}
      </View>
    </View>
  );
};

export default Quests;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 24,
    color: '#111',
    textAlign: 'center',
    paddingTop: 10,
  },
  list: {
    flexDirection: 'column',
    gap: 16,
    paddingBottom: 30,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 18,
    color: '#ff3b30',
    textAlign: 'center',
    fontWeight: '500',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    fontWeight: '500',
  },
});