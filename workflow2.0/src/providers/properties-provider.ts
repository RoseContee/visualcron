import { NodeType } from '../workflow/node-type';

export interface IValueText {
  text: string;
  value: string;
}

export interface IProperty {
  name: string;
  groupName: string;
  title: string;
  type: string;
  values?: Array<IValueText | string>;
  default?: string;
}

export interface IActionProperty {
  type: NodeType;
  properties: IProperty[];
}

export class PropertiesProvider {
  private static properties: IActionProperty[];

  public static GetProperties = (propertyType: NodeType): IProperty[] => {
    if (!this.properties) this.InitProperties();
    return this.properties.find((item) => item.type === propertyType)?.properties ?? [];
  };

  private static InitProperties = () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = JSON.parse((window as any).external.properties) as {
        activities: IActionProperty[];
      };
      this.properties = data.activities;
    } catch {
      this.properties = [];
    }
  };
}
