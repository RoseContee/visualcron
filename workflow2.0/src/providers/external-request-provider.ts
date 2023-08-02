/* eslint-disable @typescript-eslint/ban-ts-comment */
import { NodeType } from '../workflow/node-type';

export interface IEditProperty {
  nodeId: string;
  nodeType: NodeType;
  propertyName: string;
  propertyValue: unknown;
}

export const externalEditProperty = (payload: IEditProperty) => {
  // @ts-ignore the function is registered by EO.WebView.RegisterJSExtensionFunction
  sendExternalActionRequest('editProperty', JSON.stringify(payload));
};

export const externalGetVariableKeys = (variableType: string): Array<string> => {
  try {
    // @ts-ignore the function is registered by EO.WebView.RegisterJSExtensionFunction
    const result: string = sendExternalActionRequest('getVariableKeys', variableType);
    return JSON.parse(result);
  } catch (exc) {
    return ['Error: ' + (exc as Error)?.message];
  }
};
