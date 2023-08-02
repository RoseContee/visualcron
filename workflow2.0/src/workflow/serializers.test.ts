/* eslint-disable @typescript-eslint/no-explicit-any */
import { WorkflowNodeManager } from './workflow-node-manager';
import { PropertiesProvider } from '../providers/properties-provider';
import { INode } from '../store/workflowReducer';

describe('serializers test', () => {
  beforeEach(() => {
    PropertiesProvider.GetProperties = jest.fn().mockReturnValue([]);
  });

  describe('if serializer test', () => {
    test('createNode test', () => {
      const testData = `{
        "type": "ConditionsIf",
        "activityId": "9b229b84-b114-4814-816d-f5f3247cc7ad",
        "properties": {
          "isActivityDisabled": false,
          "displayName": "If (simple)",
          "errorSettings": null,
          "leftOperand": "Value 1",
          "rightOperand": "Value 2",
          "operatorType": "Equal",
          "valueType": "String",
          "then": {
            "type": "OtherWait",
            "activityId": "3b50531a-8e27-4b00-a1cd-fe674bffccbd",
            "properties": {
              "isActivityDisabled": false,
              "displayName": "Wait",
              "errorSettings": null,
              "hours": "10",
              "minutes": "20",
              "seconds": "5",
              "milliseconds": "30"
            }
          },
          "else": {
            "type": "OtherWait",
            "activityId": "3b50531a-8e27-4b00-a1cd-fe674bffccbd",
            "properties": {
              "isActivityDisabled": false,
              "displayName": "Wait",
              "errorSettings": null,
              "hours": "20",
              "minutes": "10",
              "seconds": "5",
              "milliseconds": "20"
            }
          }
        }
      }`;
      const node = WorkflowNodeManager.importNode(testData),
        value = node.value as any,
        thenValue = node.nodes[0].value as any,
        elseValue = node.nodes[1].value as any;
      expect(value.isActivityDisabled).toEqual(false);
      expect(value.displayName).toEqual('If (simple)');
      expect(value.errorSettings).toEqual(null);
      expect(value.leftOperand).toEqual('Value 1');
      expect(value.rightOperand).toEqual('Value 2');
      expect(value.operatorType).toEqual('Equal');
      expect(value.valueType).toEqual('String');
      expect(thenValue.isActivityDisabled).toEqual(false);
      expect(thenValue.displayName).toEqual('Wait');
      expect(thenValue.errorSettings).toEqual(null);
      expect(thenValue.hours).toEqual('10');
      expect(thenValue.minutes).toEqual('20');
      expect(thenValue.seconds).toEqual('5');
      expect(thenValue.milliseconds).toEqual('30');
      expect(elseValue.isActivityDisabled).toEqual(false);
      expect(elseValue.displayName).toEqual('Wait');
      expect(elseValue.errorSettings).toEqual(null);
      expect(elseValue.hours).toEqual('20');
      expect(elseValue.minutes).toEqual('10');
      expect(elseValue.seconds).toEqual('5');
      expect(elseValue.milliseconds).toEqual('20');
    });

    test('getSerializedObject test', () => {
      const testData = {
        id: '9b229b84-b114-4814-816d-f5f3247cc7ad',
        type: 'ConditionsIf',
        index: 0,
        value: {
          isActivityDisabled: false,
          displayName: 'If (simple)',
          errorSettings: null,
          leftOperand: 'Value 1',
          rightOperand: 'Value 2',
          operatorType: 'Equal',
          valueType: 'String',
        },
        nodes: [
          {
            id: '3b50531a-8e27-4b00-a1cd-fe674bffccbd',
            type: 'OtherWait',
            index: 0,
            value: {
              isActivityDisabled: false,
              displayName: 'Wait',
              errorSettings: null,
              hours: '10',
              minutes: '20',
              seconds: '5',
              milliseconds: '30',
            },
            nodes: [],
          },
          {
            id: '3b50531a-8e27-4b00-a1cd-fe674bffccbd',
            type: 'OtherWait',
            index: 1,
            value: {
              isActivityDisabled: false,
              displayName: 'Wait',
              errorSettings: null,
              hours: '20',
              minutes: '10',
              seconds: '5',
              milliseconds: '20',
            },
            nodes: [],
          },
        ],
      };
      const object = WorkflowNodeManager.exportNode(testData as INode),
        properties = (object as any).properties,
        thenProperties = (object as any).properties.then.properties,
        elseProperties = (object as any).properties.else.properties;
      expect(properties.isActivityDisabled).toEqual(false);
      expect(properties.displayName).toEqual('If (simple)');
      expect(properties.errorSettings).toEqual(null);
      expect(properties.leftOperand).toEqual('Value 1');
      expect(properties.rightOperand).toEqual('Value 2');
      expect(properties.operatorType).toEqual('Equal');
      expect(properties.valueType).toEqual('String');
      expect(thenProperties.isActivityDisabled).toEqual(false);
      expect(thenProperties.displayName).toEqual('Wait');
      expect(thenProperties.errorSettings).toEqual(null);
      expect(thenProperties.hours).toEqual('10');
      expect(thenProperties.minutes).toEqual('20');
      expect(thenProperties.seconds).toEqual('5');
      expect(thenProperties.milliseconds).toEqual('30');
      expect(elseProperties.isActivityDisabled).toEqual(false);
      expect(elseProperties.displayName).toEqual('Wait');
      expect(elseProperties.errorSettings).toEqual(null);
      expect(elseProperties.hours).toEqual('20');
      expect(elseProperties.minutes).toEqual('10');
      expect(elseProperties.seconds).toEqual('5');
      expect(elseProperties.milliseconds).toEqual('20');
    });
  });

  describe('sequence serializer test', () => {
    test('createNode test', () => {
      const testData = `{
        "type": "OtherSequence",
        "activityId": "9b229b84-b114-4814-816d-f5f3247cc7ad",
        "properties": {
          "isActivityDisabled": false,
          "displayName": "Sequence",
          "activities": [{
            "type": "OtherWait",
            "activityId": "3b50531a-8e27-4b00-a1cd-fe674bffccbd",
            "properties": {
              "isActivityDisabled": false,
              "displayName": "Wait",
              "errorSettings": null,
              "hours": "1",
              "minutes": "2",
              "seconds": "5",
              "milliseconds": "10"
            }
          }]
        }
      }`;
      const node = WorkflowNodeManager.importNode(testData),
        value = node.value as any,
        activityValue = node.nodes[0].value as any;
      expect(value.isActivityDisabled).toEqual(false);
      expect(value.displayName).toEqual('Sequence');
      expect(activityValue.isActivityDisabled).toEqual(false);
      expect(activityValue.displayName).toEqual('Wait');
      expect(activityValue.errorSettings).toEqual(null);
      expect(activityValue.hours).toEqual('1');
      expect(activityValue.minutes).toEqual('2');
      expect(activityValue.seconds).toEqual('5');
      expect(activityValue.milliseconds).toEqual('10');
    });

    test('getSerializedObject test', () => {
      const testData = {
        id: '9b229b84-b114-4814-816d-f5f3247cc7ad',
        type: 'OtherSequence',
        index: 0,
        value: {
          isActivityDisabled: false,
          displayName: 'Sequence',
        },
        nodes: [
          {
            id: '3b50531a-8e27-4b00-a1cd-fe674bffccbd',
            type: 'OtherWait',
            index: 0,
            value: {
              isActivityDisabled: false,
              displayName: 'Wait',
              errorSettings: null,
              hours: '10',
              minutes: '20',
              seconds: '5',
              milliseconds: '30',
            },
            nodes: [],
          },
        ],
      };
      const object = WorkflowNodeManager.exportNode(testData as INode),
        properties = (object as any).properties,
        activityProperties = (object as any).properties.activities[0].properties;
      expect(properties.isActivityDisabled).toEqual(false);
      expect(properties.displayName).toEqual('Sequence');
      expect(activityProperties.isActivityDisabled).toEqual(false);
      expect(activityProperties.displayName).toEqual('Wait');
      expect(activityProperties.errorSettings).toEqual(null);
      expect(activityProperties.hours).toEqual('10');
      expect(activityProperties.minutes).toEqual('20');
      expect(activityProperties.seconds).toEqual('5');
      expect(activityProperties.milliseconds).toEqual('30');
    });
  });

  describe('switch serializer test', () => {
    test('createNode test', () => {
      const testData = `{
        "type": "ConditionsSwitch",
        "activityId": "9b229b84-b114-4814-816d-f5f3247cc7ad",
        "properties": {
          "isActivityDisabled": false,
          "displayName": "Switch",
          "value": "\\"value\\"",
          "default": {
            "type": "OtherWait",
            "activityId": "3b50531a-8e27-4b00-a1cd-fe674bffccbd",
            "properties": {
              "isActivityDisabled": false,
              "displayName": "Wait",
              "errorSettings": null,
              "hours": "1",
              "minutes": "2",
              "seconds": "5",
              "milliseconds": "10"
            }
          },
          "cases": [{
            "value": "123",
            "activity": {
              "type": "OtherWait",
              "activityId": "3b50531a-8e27-4b00-a1cd-fe674bffccbd",
              "properties": {
                "isActivityDisabled": false,
                "displayName": "Wait",
                "errorSettings": null,
                "hours": "10",
                "minutes": "20",
                "seconds": "50",
                "milliseconds": "100"
              }
            }
          }]
        }
      }`;
      const node = WorkflowNodeManager.importNode(testData),
        value = node.value as any,
        defaultValue = node.nodes[0].value as any,
        caseValue = node.nodes[1].value as any,
        caseActivityValue = node.nodes[1].nodes[0].value as any;
      expect(value.isActivityDisabled).toEqual(false);
      expect(value.displayName).toEqual('Switch');
      expect(value.value).toEqual('"value"');
      expect(defaultValue.isActivityDisabled).toEqual(false);
      expect(defaultValue.displayName).toEqual('Wait');
      expect(defaultValue.errorSettings).toEqual(null);
      expect(defaultValue.hours).toEqual('1');
      expect(defaultValue.minutes).toEqual('2');
      expect(defaultValue.seconds).toEqual('5');
      expect(defaultValue.milliseconds).toEqual('10');
      expect(caseValue.value).toEqual('123');
      expect(caseActivityValue.isActivityDisabled).toEqual(false);
      expect(caseActivityValue.displayName).toEqual('Wait');
      expect(caseActivityValue.errorSettings).toEqual(null);
      expect(caseActivityValue.hours).toEqual('10');
      expect(caseActivityValue.minutes).toEqual('20');
      expect(caseActivityValue.seconds).toEqual('50');
      expect(caseActivityValue.milliseconds).toEqual('100');
    });

    test('getSerializedObject test', () => {
      const testData = {
        id: '9b229b84-b114-4814-816d-f5f3247cc7ad',
        type: 'ConditionsSwitch',
        index: 0,
        value: {
          isActivityDisabled: false,
          displayName: 'Switch',
          value: '"value"',
        },
        nodes: [
          {
            id: '3b50531a-8e27-4b00-a1cd-fe674bffccbd',
            type: 'OtherWait',
            index: 0,
            value: {
              isActivityDisabled: false,
              displayName: 'Wait',
              errorSettings: null,
              hours: '1',
              minutes: '2',
              seconds: '5',
              milliseconds: '10',
            },
            nodes: [],
          },
          {
            id: '',
            type: '',
            index: 0,
            value: {
              value: '123',
            },
            nodes: [
              {
                id: '3b50531a-8e27-4b00-a1cd-fe674bffccbd',
                type: 'OtherWait',
                index: 0,
                value: {
                  isActivityDisabled: false,
                  displayName: 'Wait',
                  errorSettings: null,
                  hours: '10',
                  minutes: '20',
                  seconds: '50',
                  milliseconds: '100',
                },
                nodes: [],
              },
            ],
          },
        ],
      };
      const object = WorkflowNodeManager.exportNode(testData as INode),
        properties = (object as any).properties,
        defaultProperties = (object as any).properties.default.properties,
        caseValue = (object as any).properties.cases[0],
        caseProperties = (object as any).properties.cases[0].activity.properties;
      expect(properties.isActivityDisabled).toEqual(false);
      expect(properties.displayName).toEqual('Switch');
      expect(properties.value).toEqual('"value"');
      expect(defaultProperties.isActivityDisabled).toEqual(false);
      expect(defaultProperties.displayName).toEqual('Wait');
      expect(defaultProperties.errorSettings).toEqual(null);
      expect(defaultProperties.hours).toEqual('1');
      expect(defaultProperties.minutes).toEqual('2');
      expect(defaultProperties.seconds).toEqual('5');
      expect(defaultProperties.milliseconds).toEqual('10');
      expect(caseValue.value).toEqual('123');
      expect(caseProperties.isActivityDisabled).toEqual(false);
      expect(caseProperties.displayName).toEqual('Wait');
      expect(caseProperties.errorSettings).toEqual(null);
      expect(caseProperties.hours).toEqual('10');
      expect(caseProperties.minutes).toEqual('20');
      expect(caseProperties.seconds).toEqual('50');
      expect(caseProperties.milliseconds).toEqual('100');
    });
  });

  describe('try catch serializer test', () => {
    test('createNode test', () => {
      const testData = `{
        "type": "ErrorHandlingTryCatch",
        "activityId": "9b229b84-b114-4814-816d-f5f3247cc7ad",
        "properties": {
          "isActivityDisabled": false,
          "displayName": "TryCatch",
          "try": {
            "type": "OtherWait",
            "activityId": "3b50531a-8e27-4b00-a1cd-fe674bffccbd",
            "properties": {
              "isActivityDisabled": false,
              "displayName": "Wait",
              "errorSettings": null,
              "hours": "1",
              "minutes": "2",
              "seconds": "5",
              "milliseconds": "10"
            }
          },
          "finally": {
            "type": "OtherWait",
            "activityId": "3b50531a-8e27-4b00-a1cd-fe674bffccbd",
            "properties": {
              "isActivityDisabled": false,
              "displayName": "Wait",
              "errorSettings": null,
              "hours": "100",
              "minutes": "200",
              "seconds": "500",
              "milliseconds": "1000"
            }
          },
          "catches": [{
            "exception": "System.ArgumentException",
            "name": "exception",
            "activity": {
              "type": "OtherWait",
              "activityId": "3b50531a-8e27-4b00-a1cd-fe674bffccbd",
              "properties": {
                "isActivityDisabled": false,
                "displayName": "Wait",
                "errorSettings": null,
                "hours": "10",
                "minutes": "20",
                "seconds": "50",
                "milliseconds": "100"
              }
            }
          }]
        }
      }`;
      const node = WorkflowNodeManager.importNode(testData),
        value = node.value as any,
        tryValue = node.nodes[0].value as any,
        finallyValue = node.nodes[1].value as any,
        catchValue = node.nodes[2].value as any,
        catchActivityValue = node.nodes[2].nodes[0].value as any;
      expect(value.isActivityDisabled).toEqual(false);
      expect(value.displayName).toEqual('TryCatch');
      expect(tryValue.isActivityDisabled).toEqual(false);
      expect(tryValue.displayName).toEqual('Wait');
      expect(tryValue.errorSettings).toEqual(null);
      expect(tryValue.hours).toEqual('1');
      expect(tryValue.minutes).toEqual('2');
      expect(tryValue.seconds).toEqual('5');
      expect(tryValue.milliseconds).toEqual('10');
      expect(finallyValue.isActivityDisabled).toEqual(false);
      expect(finallyValue.displayName).toEqual('Wait');
      expect(finallyValue.errorSettings).toEqual(null);
      expect(finallyValue.hours).toEqual('100');
      expect(finallyValue.minutes).toEqual('200');
      expect(finallyValue.seconds).toEqual('500');
      expect(finallyValue.milliseconds).toEqual('1000');
      expect(catchValue.exception).toEqual('System.ArgumentException');
      expect(catchValue.name).toEqual('exception');
      expect(catchActivityValue.isActivityDisabled).toEqual(false);
      expect(catchActivityValue.displayName).toEqual('Wait');
      expect(catchActivityValue.errorSettings).toEqual(null);
      expect(catchActivityValue.hours).toEqual('10');
      expect(catchActivityValue.minutes).toEqual('20');
      expect(catchActivityValue.seconds).toEqual('50');
      expect(catchActivityValue.milliseconds).toEqual('100');
    });

    test('getSerializedObject test', () => {
      const testData = {
        id: '9b229b84-b114-4814-816d-f5f3247cc7ad',
        type: 'ErrorHandlingTryCatch',
        index: 0,
        value: {
          isActivityDisabled: false,
          displayName: 'TryCatch',
        },
        nodes: [
          {
            id: '3b50531a-8e27-4b00-a1cd-fe674bffccbd',
            type: 'OtherWait',
            index: 0,
            value: {
              isActivityDisabled: false,
              displayName: 'Wait',
              errorSettings: null,
              hours: '1',
              minutes: '2',
              seconds: '5',
              milliseconds: '10',
            },
            nodes: [],
          },
          {
            id: '3b50531a-8e27-4b00-a1cd-fe674bffccbd',
            type: 'OtherWait',
            index: 1,
            value: {
              isActivityDisabled: false,
              displayName: 'Wait',
              errorSettings: null,
              hours: '100',
              minutes: '200',
              seconds: '500',
              milliseconds: '1000',
            },
            nodes: [],
          },
          {
            id: '',
            type: '',
            index: 2,
            value: {
              exception: 'System.ArgumentException',
              name: 'exception',
            },
            nodes: [
              {
                id: '3b50531a-8e27-4b00-a1cd-fe674bffccbd',
                type: 'OtherWait',
                index: 0,
                value: {
                  isActivityDisabled: false,
                  displayName: 'Wait',
                  errorSettings: null,
                  hours: '10',
                  minutes: '20',
                  seconds: '50',
                  milliseconds: '100',
                },
                nodes: [],
              },
            ],
          },
        ],
      };
      const object = WorkflowNodeManager.exportNode(testData as INode),
        properties = (object as any).properties,
        tryProperties = (object as any).properties.try.properties,
        finallyProperties = (object as any).properties.finally.properties,
        catchValue = (object as any).properties.catches[0],
        catchProperties = (object as any).properties.catches[0].activity.properties;
      expect(properties.isActivityDisabled).toEqual(false);
      expect(properties.displayName).toEqual('TryCatch');
      expect(tryProperties.isActivityDisabled).toEqual(false);
      expect(tryProperties.displayName).toEqual('Wait');
      expect(tryProperties.errorSettings).toEqual(null);
      expect(tryProperties.hours).toEqual('1');
      expect(tryProperties.minutes).toEqual('2');
      expect(tryProperties.seconds).toEqual('5');
      expect(tryProperties.milliseconds).toEqual('10');
      expect(finallyProperties.isActivityDisabled).toEqual(false);
      expect(finallyProperties.displayName).toEqual('Wait');
      expect(finallyProperties.errorSettings).toEqual(null);
      expect(finallyProperties.hours).toEqual('100');
      expect(finallyProperties.minutes).toEqual('200');
      expect(finallyProperties.seconds).toEqual('500');
      expect(finallyProperties.milliseconds).toEqual('1000');
      expect(catchValue.exception).toEqual('System.ArgumentException');
      expect(catchValue.name).toEqual('exception');
      expect(catchProperties.isActivityDisabled).toEqual(false);
      expect(catchProperties.displayName).toEqual('Wait');
      expect(catchProperties.errorSettings).toEqual(null);
      expect(catchProperties.hours).toEqual('10');
      expect(catchProperties.minutes).toEqual('20');
      expect(catchProperties.seconds).toEqual('50');
      expect(catchProperties.milliseconds).toEqual('100');
    });
  });
});
