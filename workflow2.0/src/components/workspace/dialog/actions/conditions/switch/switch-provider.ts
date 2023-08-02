import { INode } from '../../../../../../store/workflowReducer';

export const CASES = ['(null)', '(empty)'];

export interface ICaseValue {
  value: string | null;
}

export const getCaseValue = (value: string | null): string | null => {
  return value === '(empty)' ? '' : value === '(null)' ? null : value;
};

export const getDisplayCaseValue = (value: string | null): string => {
  return value === '' ? '(empty)' : value === null ? '(null)' : value;
};

export const isExistCaseValue = (switchNode: INode, value: string | null, currentNodeId?: string): boolean => {
  const caseNode = switchNode.nodes.find((item) => item?.index > 0 && (item.value as ICaseValue).value === value);
  if (caseNode && (!currentNodeId || caseNode.id !== currentNodeId)) {
    alert(`A switch case with the key '${value}' already exists. Choose a different key.`);
    return true;
  }
  return false;
};
