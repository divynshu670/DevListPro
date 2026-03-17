import React from 'react';
import { View, Text, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { addFavorite } from '../store/favoriteSlice';

export default ({ route }: any) => {
  const { item } = route.params;
  const dispatch = useDispatch();

  return (
    <View style={{ padding: 20 }}>
      <Text>{item.title}</Text>
      <Text>{item.body}</Text>
      <Button title="❤️" onPress={() => dispatch(addFavorite(item))} />
    </View>
  );
};