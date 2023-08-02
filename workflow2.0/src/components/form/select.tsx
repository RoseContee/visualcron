import React, { FC, ReactElement, useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { IValueText } from '../../providers/properties-provider';

type SelectOption = IValueText | string;
interface IProps {
  className?: string;
  autoFocus?: boolean;
  value?: string | null;
  options?: Array<SelectOption>;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
}

const Select: FC<IProps> = ({ className, autoFocus, value, options, onChange, onBlur }): ReactElement => {
  const thisRef = useRef<HTMLDivElement>(null),
    [focus, _setFocus] = useState(!!autoFocus),
    focusRef = useRef(focus),
    setFocus = (focus: boolean) => {
      focusRef.current = focus;
      _setFocus(focus);
    },
    [selectedIndex, setSelectedIndex] = useState(-1),
    [text, setText] = useState(''),
    [active, _setActive] = useState(false),
    activeRef = useRef(active),
    setActive = (active: boolean) => {
      activeRef.current = active;
      _setActive(active);
    },
    [hover, setHover] = useState(-1);

  useEffect(() => {
    document.addEventListener('mousedown', onClickOutsideSelect);
    return () => {
      document.removeEventListener('mousedown', onClickOutsideSelect);
    };
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    const index = options?.findIndex((el) => {
      return (!el || typeof el === 'string' ? el : el.value) === value;
    });
    setSelectedIndex(index !== undefined ? index : -1);
  }, [value, options]);

  useEffect(() => {
    if (!focus && onBlur) {
      const option = !options ? '' : options[selectedIndex];
      onBlur(!option || typeof option === 'string' ? option : option.value);
    }
    // eslint-disable-next-line
  }, [focus]);

  useEffect(() => {
    const option = !options ? '' : options[selectedIndex];
    setText(!option || typeof option === 'string' ? option : option.text);
    // eslint-disable-next-line
  }, [selectedIndex]);

  const onClickOutsideSelect = (e: MouseEvent) => {
    if (!thisRef.current?.contains(e.target as Node)) {
      setActive(false);
      if (focusRef.current) setFocus(false);
    }
  };

  const onToggleOptions = () => {
    setActive(!active);
    setHover(selectedIndex);
  };

  const onClickValue = (index: number) => {
    if (onChange) {
      const option = !options ? '' : options[index];
      onChange(!option || typeof option === 'string' ? option : option.value);
    }
    setSelectedIndex(index);
    setActive(false);
  };

  return (
    <div
      className={`custom-select form-control border-0 p-0 ${active ? 'active' : ''} ${className || ''}`}
      ref={thisRef}
      onClick={() => setFocus(true)}
    >
      <div className="selected-text input-group" onContextMenu={() => setActive(false)} onClick={onToggleOptions}>
        <div className="form-control">{text}</div>
        <div className="input-group-text">
          <FontAwesomeIcon icon={faCaretDown} />
        </div>
      </div>
      <ul className="custom-select-options" style={{ width: thisRef.current?.clientWidth }}>
        {options && options.length ? (
          options.map((option, index) => {
            return (
              <li
                key={index}
                className={hover === index ? 'selected' : undefined}
                onMouseEnter={() => setHover(index)}
                onClick={() => onClickValue(index)}
              >
                {(!option || typeof option === 'string' ? option : option.text) || '\u00A0'}
              </li>
            );
          })
        ) : (
          <li onClick={() => onClickValue(-1)}>&nbsp;</li>
        )}
      </ul>
    </div>
  );
};

export default Select;
