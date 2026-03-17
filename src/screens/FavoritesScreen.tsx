import React, { useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { load, save } from '../utils/storage';
import { setFavorites } from '../store/favoriteSlice';

export default () => {
  const dispatch = useDispatch();
  const data = useSelector((s: any) => s.favorites);

  useEffect(() => {
    load('favorites').then(d => dispatch(setFavorites(d)));
  }, []);

  useEffect(() => {
    save('favorites', data);
  }, [data]);

  return (
    <View>
      <FlatList
        data={data}
        keyExtractor={i => i.id.toString()}
        renderItem={({ item }) => (
          <Text style={{ padding: 10 }}>{item.title}</Text>
        )}
      />
    </View>
  );
};