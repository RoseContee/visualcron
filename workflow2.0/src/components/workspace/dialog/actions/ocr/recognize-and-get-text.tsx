import React, { FC, ReactElement } from 'react';
import Form from '../../../../form';
import { useAppDispatch } from '../../../../../store';
import { INode, updateNodeProperty } from '../../../../../store/workflowReducer';
import { PropertiesProvider } from '../../../../../providers/properties-provider';
import { NodeType } from '../../../../../workflow/node-type';

interface IProps {
  node: INode;
}

interface INodeValue {
  searchString: string;
  ocrLang: string;
  isCaseSensitive: boolean;
}

const SearchStringPropertyName = 'searchString',
  OCRLangPropertyName = 'ocrLang',
  IsCaseSensitivePropertyName = 'isCaseSensitive';

const RecognizeAndGetText: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { searchString, ocrLang, isCaseSensitive } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.OCRRecognizeAndGetText),
    searchStringProperty = properties.find((item) => item.name === SearchStringPropertyName),
    ocrLangProperty = properties.find((item) => item.name === OCRLangPropertyName),
    isCaseSensitiveProperty = properties.find((item) => item.name === IsCaseSensitivePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select a area</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-30">Search text:</span>
        <Form
          property={searchStringProperty}
          value={searchString}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: searchStringProperty?.name ?? SearchStringPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-30">OCR language:</span>
        <Form
          property={ocrLangProperty}
          value={ocrLang}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: ocrLangProperty?.name ?? OCRLangPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <label className="form-check">
        <Form
          property={isCaseSensitiveProperty}
          value={isCaseSensitive}
          onChange={(value: boolean) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: isCaseSensitiveProperty?.name ?? IsCaseSensitivePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <span className="form-check-label ms-1">Is Case Sensitive</span>
      </label>
    </div>
  );
};

export default RecognizeAndGetText;
