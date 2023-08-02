import { dispatch } from '../store';
import { ICardData, setData, updateData, deleteData } from '../store/cards-data-reducer';

interface IData {
  cardsData: ICardData[];
}

export class CardsDataManager {
  public static importCardsData(data: string) {
    dispatch(setData((JSON.parse(data) as IData).cardsData));
  }

  public static updateCardsData(data: string) {
    try {
      (JSON.parse(data) as IData).cardsData.forEach((item) => {
        dispatch(updateData({ cardId: item.cardId, data: item.data }));
      });
    } catch {
      console.log(`Cannot updateCardsData in CardsDataManager.`);
    }
  }

  public static updateCardData(data: string) {
    try {
      const cardData = (JSON.parse(data) as { cardData: ICardData }).cardData;
      dispatch(updateData({ cardId: cardData.cardId, data: cardData.data }));
    } catch {
      console.log(`Cannot updateCardData in CardsDataManager.`);
    }
  }

  public static removeCardData(cardId: string) {
    dispatch(deleteData(cardId));
  }
}
