import React, { useEffect, useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  ActivityIndicator,
  Button,
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, hydrateUsers } from '../store/userSlice';
import { RootState } from '../store/store';
import { useAppState } from '../hooks/useAppState';
import { useDebounce } from '../hooks/useDebounce';
import { save, load } from '../utils/storage';

const UserListScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const { data, page, loading, error, hasMore } = useSelector(
    (s: RootState) => s.users
  );

  const [search, setSearch] = useState('');
  const debounced = useDebounce(search);

  useEffect(() => {
    const init = async () => {
      const cached = await load('users');
      if (cached?.length) {
        dispatch(hydrateUsers(cached));
      } else {
        dispatch(fetchUsers(1) as any);
      }
    };
    init();
  }, []);

  useAppState(() => save('users', data));

  const loadMore = () => {
    if (!loading && hasMore) {
      dispatch(fetchUsers(page) as any);
    }
  };

  const filtered = data.filter(i =>
    i.title.toLowerCase().includes(debounced.toLowerCase())
  );

  const renderItem = useCallback(
    ({ item }: any) => (
      <Text
        style={{ padding: 12, borderBottomWidth: 1 }}
        onPress={() => navigation.navigate('Detail', { item })}
      >
        {item.title}
      </Text>
    ),
    []
  );

  if (loading && !data.length) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return (
      <View>
        <Text>{error}</Text>
        <Button title="Retry" onPress={() => dispatch(fetchUsers(1) as any)} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <TextInput
        placeholder="🔍"
        value={search}
        onChangeText={setSearch}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <FlatList
        data={filtered}
        keyExtractor={i => i.id.toString()}
        renderItem={renderItem}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        windowSize={5}
        maxToRenderPerBatch={10}
        removeClippedSubviews
        ListFooterComponent={
          loading ? <ActivityIndicator /> : null
        }
      />
    </View>
  );
};

export default UserListScreen;