import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '.';

export interface ICardData {
  cardId: string;
  data: unknown;
}

interface ICardsDataState {
  data: ICardData[];
}

const initialState: ICardsDataState = {
  data: [],
};

const cardsDataSlice = createSlice({
  name: 'cardsData',
  initialState,
  reducers: {
    setData: (state, { payload: cardsData }: PayloadAction<ICardData[]>) => {
      state.data = cardsData;
    },
    updateData: (state, { payload }: PayloadAction<{ cardId: string; data: unknown }>) => {
      const { cardId, data } = payload;
      state.data = state.data.map((item) => {
        if (item.cardId !== cardId) return item;
        item.data = data;
        return item;
      });
    },
    deleteData: (state, { payload: cardId }: PayloadAction<string>) => {
      state.data = state.data.filter((item) => item.cardId !== cardId);
    },
  },
});

export const { setData, updateData, deleteData } = cardsDataSlice.actions;
export const getCardDataById = createSelector(
  [(state: RootState) => state.cardsData.data, (state, cardId: string) => cardId],
  (data, cardId) => data.find((item) => item.cardId === cardId)?.data
);

export default cardsDataSlice.reducer;
