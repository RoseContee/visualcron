import React, { FC, ReactElement, useEffect, useState } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';
import { convertMilisecondsToTimeFormat, dateCompare } from '../../../../../providers/utils-provider';
import { getMaxDate, getMinDate } from './roi-provider';

interface IData {
  roi: {
    date: string;
    time: number;
  }[];
}

interface IProps {
  card: ICard;
}

const ROITime: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const roi = data?.roi ?? [];
  const [from, setFrom] = useState(getMinDate(roi));
  const [to, setTo] = useState(getMaxDate(roi));
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const total = roi.reduce((total, item) => {
      if (
        (!from || dateCompare(`${from} 00:00:00`, item.date) <= 0) &&
        (!to || dateCompare(item.date, `${to} 23:59:59`) <= 0)
      ) {
        total += item.time;
      }
      return total;
    }, 0);
    setTotal(total);
  }, [from, to]);

  return (
    <div className="p-1">
      <div id={`card-setting-${card.id}`} className="collapse">
        <p className="mb-1">Date range:</p>
        <div className="input-group w-75">
          <input type="date" className="form-control" value={from} onChange={(e) => setFrom(e.target.value)} />
          <div className="input-group-text mx-1">to:</div>
          <input type="date" className="form-control" value={to} onChange={(e) => setTo(e.target.value)} />
        </div>
      </div>
      <div className="main-area">
        <p>Range total</p>
        <h5 className="fw-light text-center m-0">{convertMilisecondsToTimeFormat(total)}</h5>
      </div>
    </div>
  );
};

export default ROITime;
