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
  isInteractive: string;
}

const IsInteractivePropertyName = 'isInteractive';

const SetExcelInteractivity: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { isInteractive } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelSetExcelInteractivity),
    isInteractiveProperty = properties.find((item) => item.name === IsInteractivePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <label className="form-check">
        <span className="form-check-label me-1">Is interactive:</span>
        <Form
          property={isInteractiveProperty}
          value={isInteractive}
          onChange={(value: boolean) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: isInteractiveProperty?.name ?? IsInteractivePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </label>
    </div>
  );
};

export default SetExcelInteractivity;
