import store from '../store'
import { IActionType, IPropertyGroup, IPropertyType } from '../types'
import ActionService from './action'

class PropertiesService {
    static CASES = [
        '(null)', '(empty)',
    ]
    static EXCEPTIONS = [
        'System.ArgumentException', 'System.NullReferenceException', 'System.IO.IOException',
        'System.InvalidOperationException', 'System.Exception', 'Browse for Types...',
    ]

    static properties(type: IActionType) {
        const properties = store.getState().settings.properties
        return (properties || {})[type]
    }

    static propertyGroup(selectedAction: string, categorized: boolean, keyword: string) {
        const propertyGroup = {} as IPropertyGroup,
            action = ActionService.findAction(selectedAction)
        if (action) {
            const properties = this.properties(action.constructor.name as IActionType)
            if (properties) {
                const box = Array.from(properties)
                box.sort((a, b) => {
                    let result
                    if (categorized) {
                        result = a.groupName.localeCompare(b.groupName)
                        if (!result) result = a.name.localeCompare(b.name)
                    } else {
                        result = a.name.localeCompare(b.name)
                    }
                    return result
                })
                box.forEach(property => {
                    if (property.title.toLowerCase().includes(keyword.toLowerCase())) {
                        const key = categorized ? property.groupName : ''
                        if (!propertyGroup[key]) propertyGroup[key] = []
                        propertyGroup[key].push(property)
                    }
                })
            }
        }
        return propertyGroup
    }

    static defaultValue(property: IPropertyType) {
        if (property.default !== undefined) return property.default
        if (property.type === 'number') return 0
        if (['string', 'multiline', 'combobox', 'keys'].includes(property.type)) return ''
        if (property.type === 'checkbox') return false
        return null
    }

    static property(type: IActionType, key: string) {
        const properties = this.properties(type)
        if (!properties) return null
        return properties.find(property => property.name === key)
    }

    static initProperties() {
        window.loadProperties({
            "activities": [
              {
                "type": "ConditionsIf",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "If (simple)"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "leftOperand",
                    "groupName": "Input",
                    "title": "Left operand",
                    "type": "string",
                    "default": "Value 1"
                  },
                  {
                    "name": "rightOperand",
                    "groupName": "Input",
                    "title": "Right operand",
                    "type": "string",
                    "default": "Value 2"
                  },
                  {
                    "name": "operatorType",
                    "groupName": "Input",
                    "title": "Operator type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Equal",
                        "text": "Equal"
                      },
                      {
                        "value": "NotEqual",
                        "text": "Not equal"
                      },
                      {
                        "value": "Contains",
                        "text": "Contains"
                      },
                      {
                        "value": "Smaller",
                        "text": "Smaller"
                      },
                      {
                        "value": "Larger",
                        "text": "Larger"
                      },
                      {
                        "value": "SmallerOrEqual",
                        "text": "Smaller or equal"
                      },
                      {
                        "value": "LargerOrEqual",
                        "text": "Larger or equal"
                      },
                      {
                        "value": "NotContains",
                        "text": "Not contains"
                      },
                      {
                        "value": "NotCheck",
                        "text": "Do not check"
                      },
                      {
                        "value": "RegExMatch",
                        "text": "RegEx match"
                      },
                      {
                        "value": "RegExNoMatch",
                        "text": "RegEx no match"
                      }
                    ],
                    "default": "Equal"
                  },
                  {
                    "name": "valueType",
                    "groupName": "Input",
                    "title": "Value type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Boolean",
                        "text": "Boolean"
                      },
                      {
                        "value": "Decimal",
                        "text": "Decimal"
                      },
                      {
                        "value": "Double",
                        "text": "Double"
                      },
                      {
                        "value": "DateTime",
                        "text": "Date time"
                      },
                      {
                        "value": "Int16",
                        "text": "Int16"
                      },
                      {
                        "value": "Int32",
                        "text": "Int32"
                      },
                      {
                        "value": "Int64",
                        "text": "Int64"
                      },
                      {
                        "value": "String",
                        "text": "String"
                      }
                    ],
                    "default": "String"
                  }
                ]
              },
              {
                "type": "ConditionsSwitch",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Switch"
                  },
                  {
                    "name": "value",
                    "groupName": "Input",
                    "title": "Value",
                    "type": "multiline",
                    "default": "\"value\""
                  }
                ]
              },
              {
                "type": "ErrorHandlingTryCatch",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Try Catch"
                  }
                ]
              },
              {
                "type": "ErrorHandlingThrow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Throw"
                  },
                  {
                    "name": "exception",
                    "groupName": "Input",
                    "title": "Exception",
                    "type": "multiline",
                    "default": "New System.Exception()"
                  },
                  {
                    "name": "expressionLanguage",
                    "groupName": "Misc",
                    "title": "Language",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ErrorHandlingRethrow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Rethrow"
                  }
                ]
              },
              {
                "type": "LoopsWhile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "While"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "leftOperand",
                    "groupName": "Input",
                    "title": "Left operand",
                    "type": "string",
                    "default": "Value 1"
                  },
                  {
                    "name": "rightOperand",
                    "groupName": "Input",
                    "title": "Right operand",
                    "type": "string",
                    "default": "Value 2"
                  },
                  {
                    "name": "operatorType",
                    "groupName": "Input",
                    "title": "Operator type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Equal",
                        "text": "Equal"
                      },
                      {
                        "value": "NotEqual",
                        "text": "Not equal"
                      },
                      {
                        "value": "Contains",
                        "text": "Contains"
                      },
                      {
                        "value": "Smaller",
                        "text": "Smaller"
                      },
                      {
                        "value": "Larger",
                        "text": "Larger"
                      },
                      {
                        "value": "SmallerOrEqual",
                        "text": "Smaller or equal"
                      },
                      {
                        "value": "LargerOrEqual",
                        "text": "Larger or equal"
                      },
                      {
                        "value": "NotContains",
                        "text": "Not contains"
                      },
                      {
                        "value": "NotCheck",
                        "text": "Do not check"
                      },
                      {
                        "value": "RegExMatch",
                        "text": "RegEx match"
                      },
                      {
                        "value": "RegExNoMatch",
                        "text": "RegEx no match"
                      }
                    ],
                    "default": "Equal"
                  },
                  {
                    "name": "valueType",
                    "groupName": "Input",
                    "title": "Value type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "String",
                        "text": "String"
                      },
                      {
                        "value": "Boolean",
                        "text": "Boolean"
                      },
                      {
                        "value": "Decimal",
                        "text": "Decimal"
                      },
                      {
                        "value": "Double",
                        "text": "Double"
                      },
                      {
                        "value": "DateTime",
                        "text": "Date time"
                      },
                      {
                        "value": "Int16",
                        "text": "Int16"
                      },
                      {
                        "value": "Int32",
                        "text": "Int32"
                      },
                      {
                        "value": "Int64",
                        "text": "Int64"
                      }
                    ],
                    "default": "String"
                  },
                  {
                    "name": "maxIterations",
                    "groupName": "Input",
                    "title": "Max iterations",
                    "type": "string",
                    "default": "1000"
                  },
                  {
                    "name": "loopID",
                    "groupName": "Misc",
                    "title": "Loop ID",
                    "type": "string",
                    "default": "1001"
                  }
                ]
              },
              {
                "type": "LoopsDoWhile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Do While"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "leftOperand",
                    "groupName": "Input",
                    "title": "Left operand",
                    "type": "string",
                    "default": "Value 1"
                  },
                  {
                    "name": "rightOperand",
                    "groupName": "Input",
                    "title": "Right operand",
                    "type": "string",
                    "default": "Value 2"
                  },
                  {
                    "name": "operatorType",
                    "groupName": "Input",
                    "title": "Operator type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Equal",
                        "text": "Equal"
                      },
                      {
                        "value": "NotEqual",
                        "text": "Not equal"
                      },
                      {
                        "value": "Contains",
                        "text": "Contains"
                      },
                      {
                        "value": "Smaller",
                        "text": "Smaller"
                      },
                      {
                        "value": "Larger",
                        "text": "Larger"
                      },
                      {
                        "value": "SmallerOrEqual",
                        "text": "Smaller or equal"
                      },
                      {
                        "value": "LargerOrEqual",
                        "text": "Larger or equal"
                      },
                      {
                        "value": "NotContains",
                        "text": "Not contains"
                      },
                      {
                        "value": "NotCheck",
                        "text": "Do not check"
                      },
                      {
                        "value": "RegExMatch",
                        "text": "RegEx match"
                      },
                      {
                        "value": "RegExNoMatch",
                        "text": "RegEx no match"
                      }
                    ],
                    "default": "Equal"
                  },
                  {
                    "name": "valueType",
                    "groupName": "Input",
                    "title": "Value type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "String",
                        "text": "String"
                      },
                      {
                        "value": "Boolean",
                        "text": "Boolean"
                      },
                      {
                        "value": "Decimal",
                        "text": "Decimal"
                      },
                      {
                        "value": "Double",
                        "text": "Double"
                      },
                      {
                        "value": "DateTime",
                        "text": "Date time"
                      },
                      {
                        "value": "Int16",
                        "text": "Int16"
                      },
                      {
                        "value": "Int32",
                        "text": "Int32"
                      },
                      {
                        "value": "Int64",
                        "text": "Int64"
                      }
                    ],
                    "default": "String"
                  },
                  {
                    "name": "maxIterations",
                    "groupName": "Input",
                    "title": "Max iterations",
                    "type": "string",
                    "default": "1000"
                  },
                  {
                    "name": "loopID",
                    "groupName": "Misc",
                    "title": "Loop ID",
                    "type": "string",
                    "default": "1001"
                  }
                ]
              },
              {
                "type": "LoopsFor",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "For"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "from",
                    "groupName": "Input",
                    "title": "From",
                    "type": "string",
                    "default": "1"
                  },
                  {
                    "name": "to",
                    "groupName": "Input",
                    "title": "To",
                    "type": "string",
                    "default": "3"
                  },
                  {
                    "name": "step",
                    "groupName": "Input",
                    "title": "Step",
                    "type": "string",
                    "default": "1"
                  },
                  {
                    "name": "loopID",
                    "groupName": "Misc",
                    "title": "Loop ID",
                    "type": "string",
                    "default": "1001"
                  }
                ]
              },
              {
                "type": "LoopsForEach",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "For Each"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "values",
                    "groupName": "Input",
                    "title": "Values",
                    "type": "multiline"
                  },
                  {
                    "name": "column",
                    "groupName": "Input",
                    "title": "Use column",
                    "type": "string",
                    "default": "0"
                  },
                  {
                    "name": "textQualifier",
                    "groupName": "Input",
                    "title": "Text qualifier",
                    "type": "string"
                  },
                  {
                    "name": "startRow",
                    "groupName": "Input",
                    "title": "Start row",
                    "type": "string",
                    "default": "1"
                  },
                  {
                    "name": "fieldSeparator",
                    "groupName": "Input",
                    "title": "Field separator",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Colon",
                        "text": "Colon"
                      },
                      {
                        "value": "Semicolon",
                        "text": "Semicolon"
                      },
                      {
                        "value": "Comma",
                        "text": "Comma"
                      },
                      {
                        "value": "Pipe",
                        "text": "Pipe"
                      },
                      {
                        "value": "Tab",
                        "text": "Tab"
                      },
                      {
                        "value": "Blankspace",
                        "text": "Blankspace"
                      },
                      {
                        "value": "Tilde",
                        "text": "Tilde"
                      },
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "Equal",
                        "text": "Equal"
                      },
                      {
                        "value": "Cr",
                        "text": "Cr"
                      },
                      {
                        "value": "CrLF",
                        "text": "Cr LF"
                      },
                      {
                        "value": "Lf",
                        "text": "Lf"
                      }
                    ],
                    "default": "Tab"
                  },
                  {
                    "name": "lineBreak",
                    "groupName": "Input",
                    "title": "Line break",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Cr",
                        "text": "Cr"
                      },
                      {
                        "value": "CrLf",
                        "text": "Cr lf"
                      },
                      {
                        "value": "Lf",
                        "text": "Lf"
                      },
                      {
                        "value": "Comma",
                        "text": "Comma"
                      },
                      {
                        "value": "SemiColon",
                        "text": "Semi colon"
                      },
                      {
                        "value": "Pipe",
                        "text": "Pipe"
                      },
                      {
                        "value": "Tab",
                        "text": "Tab"
                      },
                      {
                        "value": "NoLineBreak",
                        "text": "No line break"
                      }
                    ],
                    "default": "CrLf"
                  },
                  {
                    "name": "loopID",
                    "groupName": "Misc",
                    "title": "Loop ID",
                    "type": "string",
                    "default": "1001"
                  }
                ]
              },
              {
                "type": "LoopsFlow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Flow"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "variables",
                    "groupName": "Misc",
                    "title": "Variables",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "LoopsLabel",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Label"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "LoopsGoTo",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Go to"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "labelName",
                    "groupName": "Input",
                    "title": "Label name",
                    "type": "combobox"
                  }
                ]
              },
              {
                "type": "LoopsEndLoop",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "End Loop"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "LoopsContinueLoop",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Continue Loop"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "OtherAssign",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Assign"
                  },
                  {
                    "name": "assignTo",
                    "groupName": "Input",
                    "title": "Assign to",
                    "type": "string"
                  },
                  {
                    "name": "assignToType",
                    "groupName": "Misc",
                    "title": "Assign to type",
                    "type": "string"
                  },
                  {
                    "name": "assignValue",
                    "groupName": "Input",
                    "title": "Assign value",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "OtherSequence",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Sequence"
                  },
                  {
                    "name": "variables",
                    "groupName": "Misc",
                    "title": "Variables",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "OtherWait",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Wait"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "hours",
                    "groupName": "Input",
                    "title": "Hours",
                    "type": "string",
                    "default": "0"
                  },
                  {
                    "name": "minutes",
                    "groupName": "Input",
                    "title": "Minutes",
                    "type": "string",
                    "default": "0"
                  },
                  {
                    "name": "seconds",
                    "groupName": "Input",
                    "title": "Seconds",
                    "type": "string",
                    "default": "0"
                  },
                  {
                    "name": "milliseconds",
                    "groupName": "Input",
                    "title": "Milliseconds",
                    "type": "string",
                    "default": "0"
                  }
                ]
              },
              {
                "type": "ProcessesStartProcess",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Start Process"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "fileName",
                    "groupName": "Misc",
                    "title": "File name",
                    "type": "string"
                  },
                  {
                    "name": "arguments",
                    "groupName": "Misc",
                    "title": "Arguments",
                    "type": "string"
                  },
                  {
                    "name": "workingDirectory",
                    "groupName": "Misc",
                    "title": "Working directory",
                    "type": "string"
                  },
                  {
                    "name": "priority",
                    "groupName": "Misc",
                    "title": "Priority",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Normal",
                        "text": "Normal"
                      },
                      {
                        "value": "Idle",
                        "text": "Idle"
                      },
                      {
                        "value": "High",
                        "text": "High"
                      },
                      {
                        "value": "RealTime",
                        "text": "Real time"
                      },
                      {
                        "value": "BelowNormal",
                        "text": "Below normal"
                      },
                      {
                        "value": "AboveNormal",
                        "text": "Above normal"
                      }
                    ]
                  },
                  {
                    "name": "waitingForExit",
                    "groupName": "Misc",
                    "title": "Waiting for exit",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ProcessesCloseProcess",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Close Process"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "timeoutToKill",
                    "groupName": "Misc",
                    "title": "Timeout to kill",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WindowsAttachWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Attach Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "attachedWindow",
                    "groupName": "Misc",
                    "title": "Attached window",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "WindowsCloseWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Close Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "WindowsGetActiveWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Get Active Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "activeWindow",
                    "groupName": "Misc",
                    "title": "Active window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  },
                  {
                    "name": "processIcon",
                    "groupName": "Misc",
                    "title": "Process icon",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WindowsHideWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Hide Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "WindowsMaximizeWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Maximize Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "WindowsMinimizeWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Minimize Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "WindowsMoveWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Move Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "x",
                    "groupName": "Misc",
                    "title": "X",
                    "type": "string"
                  },
                  {
                    "name": "y",
                    "groupName": "Misc",
                    "title": "Y",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "WindowsResizeWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Resize Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "width",
                    "groupName": "Misc",
                    "title": "Width",
                    "type": "string"
                  },
                  {
                    "name": "height",
                    "groupName": "Misc",
                    "title": "Height",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "WindowsRestoreWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Restore Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "WindowsShowWindow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Show Window"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "title",
                    "groupName": "Misc",
                    "title": "Title",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "window",
                    "groupName": "Misc",
                    "title": "Window",
                    "type": "string"
                  },
                  {
                    "name": "waitForWindow",
                    "groupName": "Misc",
                    "title": "Wait for window",
                    "type": "string"
                  },
                  {
                    "name": "setFocus",
                    "groupName": "Misc",
                    "title": "Set focus",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "TextSendText",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Send Text"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "inputText",
                    "groupName": "Misc",
                    "title": "Input text",
                    "type": "string"
                  },
                  {
                    "name": "mode",
                    "groupName": "Misc",
                    "title": "Mode",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "Overwrite",
                        "text": "Overwrite"
                      },
                      {
                        "value": "Append",
                        "text": "Append"
                      },
                      {
                        "value": "InsertInFront",
                        "text": "Insert in front"
                      }
                    ]
                  },
                  {
                    "name": "case",
                    "groupName": "Misc",
                    "title": "Case",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "UpperCase",
                        "text": "Upper case"
                      },
                      {
                        "value": "LowerCase",
                        "text": "Lower case"
                      }
                    ]
                  },
                  {
                    "name": "typingDelay",
                    "groupName": "Misc",
                    "title": "Typing delay",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ImageTakeScreenshot",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Take Screenshot"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "screenshotSettings",
                    "groupName": "Misc",
                    "title": "Screenshot settings",
                    "type": "additional"
                  },
                  {
                    "name": "saveToFile",
                    "groupName": "Misc",
                    "title": "Save to file",
                    "type": "checkbox"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  },
                  {
                    "name": "saveToClipboard",
                    "groupName": "Misc",
                    "title": "Save to clipboard",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "ControlsExpandCollapse",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Expand/Collapse"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "state",
                    "groupName": "Misc",
                    "title": "State",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Expand",
                        "text": "Expand"
                      },
                      {
                        "value": "Collapse",
                        "text": "Collapse"
                      }
                    ]
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ControlsGetValue",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Get Value"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "variableType",
                    "groupName": "Misc",
                    "title": "Variable type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  },
                  {
                    "name": "variableName",
                    "groupName": "Misc",
                    "title": "Variable name",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ControlsInvoke",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Invoke"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ControlsSelectionState",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Selection State"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "selectionType",
                    "groupName": "Misc",
                    "title": "Selection type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Single",
                        "text": "Single"
                      },
                      {
                        "value": "Append",
                        "text": "Append"
                      },
                      {
                        "value": "Deselect",
                        "text": "Deselect"
                      }
                    ]
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ControlsSetValue",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Value"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "value",
                    "groupName": "Misc",
                    "title": "Value",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ControlsSetFocus",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Focus"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "MouseClick",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Click"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "offsetX",
                    "groupName": "Misc",
                    "title": "Offset X",
                    "type": "string"
                  },
                  {
                    "name": "offsetY",
                    "groupName": "Misc",
                    "title": "Offset Y",
                    "type": "string"
                  },
                  {
                    "name": "clickManually",
                    "groupName": "Misc",
                    "title": "Click manually",
                    "type": "checkbox"
                  },
                  {
                    "name": "cursorPointX",
                    "groupName": "Misc",
                    "title": "Cursor point X",
                    "type": "string"
                  },
                  {
                    "name": "cursorPointY",
                    "groupName": "Misc",
                    "title": "Cursor point Y",
                    "type": "string"
                  },
                  {
                    "name": "mouseButton",
                    "groupName": "Misc",
                    "title": "Mouse button",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "Left",
                        "text": "Left"
                      },
                      {
                        "value": "Right",
                        "text": "Right"
                      },
                      {
                        "value": "Middle",
                        "text": "Middle"
                      },
                      {
                        "value": "XButton1",
                        "text": "X button1"
                      },
                      {
                        "value": "XButton2",
                        "text": "X button2"
                      },
                      {
                        "value": "HScroll",
                        "text": "H scroll"
                      },
                      {
                        "value": "VScroll",
                        "text": "V scroll"
                      }
                    ]
                  },
                  {
                    "name": "pressedKeys",
                    "groupName": "Misc",
                    "title": "Pressed keys",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "MouseDoubleClick",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Double Click"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "offsetX",
                    "groupName": "Misc",
                    "title": "Offset X",
                    "type": "string"
                  },
                  {
                    "name": "offsetY",
                    "groupName": "Misc",
                    "title": "Offset Y",
                    "type": "string"
                  },
                  {
                    "name": "clickManually",
                    "groupName": "Misc",
                    "title": "Click manually",
                    "type": "checkbox"
                  },
                  {
                    "name": "cursorPointX",
                    "groupName": "Misc",
                    "title": "Cursor point X",
                    "type": "string"
                  },
                  {
                    "name": "cursorPointY",
                    "groupName": "Misc",
                    "title": "Cursor point Y",
                    "type": "string"
                  },
                  {
                    "name": "mouseButton",
                    "groupName": "Misc",
                    "title": "Mouse button",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "Left",
                        "text": "Left"
                      },
                      {
                        "value": "Right",
                        "text": "Right"
                      },
                      {
                        "value": "Middle",
                        "text": "Middle"
                      },
                      {
                        "value": "XButton1",
                        "text": "X button1"
                      },
                      {
                        "value": "XButton2",
                        "text": "X button2"
                      },
                      {
                        "value": "HScroll",
                        "text": "H scroll"
                      },
                      {
                        "value": "VScroll",
                        "text": "V scroll"
                      }
                    ]
                  },
                  {
                    "name": "pressedKeys",
                    "groupName": "Misc",
                    "title": "Pressed keys",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "MouseMouseKey",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Mouse Move"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "status",
                    "groupName": "Misc",
                    "title": "Status",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Up",
                        "text": "Up"
                      },
                      {
                        "value": "Down",
                        "text": "Down"
                      }
                    ]
                  },
                  {
                    "name": "offsetX",
                    "groupName": "Misc",
                    "title": "Offset X",
                    "type": "string"
                  },
                  {
                    "name": "offsetY",
                    "groupName": "Misc",
                    "title": "Offset Y",
                    "type": "string"
                  },
                  {
                    "name": "clickManually",
                    "groupName": "Misc",
                    "title": "Click manually",
                    "type": "checkbox"
                  },
                  {
                    "name": "cursorPointX",
                    "groupName": "Misc",
                    "title": "Cursor point X",
                    "type": "string"
                  },
                  {
                    "name": "cursorPointY",
                    "groupName": "Misc",
                    "title": "Cursor point Y",
                    "type": "string"
                  },
                  {
                    "name": "mouseButton",
                    "groupName": "Misc",
                    "title": "Mouse button",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "Left",
                        "text": "Left"
                      },
                      {
                        "value": "Right",
                        "text": "Right"
                      },
                      {
                        "value": "Middle",
                        "text": "Middle"
                      },
                      {
                        "value": "XButton1",
                        "text": "X button1"
                      },
                      {
                        "value": "XButton2",
                        "text": "X button2"
                      },
                      {
                        "value": "HScroll",
                        "text": "H scroll"
                      },
                      {
                        "value": "VScroll",
                        "text": "V scroll"
                      }
                    ]
                  },
                  {
                    "name": "pressedKeys",
                    "groupName": "Misc",
                    "title": "Pressed keys",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "MouseMouseMove",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Mouse Key"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "offsetX",
                    "groupName": "Misc",
                    "title": "Offset X",
                    "type": "string"
                  },
                  {
                    "name": "offsetY",
                    "groupName": "Misc",
                    "title": "Offset Y",
                    "type": "string"
                  },
                  {
                    "name": "useManual",
                    "groupName": "Misc",
                    "title": "Use manual",
                    "type": "checkbox"
                  },
                  {
                    "name": "cursorPointX",
                    "groupName": "Misc",
                    "title": "Cursor point X",
                    "type": "string"
                  },
                  {
                    "name": "cursorPointY",
                    "groupName": "Misc",
                    "title": "Cursor point Y",
                    "type": "string"
                  },
                  {
                    "name": "hoverTime",
                    "groupName": "Misc",
                    "title": "Hover time",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "OCRSearchTextAndClick",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Search Text and Click"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "searchString",
                    "groupName": "Misc",
                    "title": "Search string",
                    "type": "string"
                  },
                  {
                    "name": "ocrLang",
                    "groupName": "Misc",
                    "title": "OCR lang",
                    "type": "string"
                  },
                  {
                    "name": "isCaseSensitive",
                    "groupName": "Misc",
                    "title": "Is case sensitive",
                    "type": "checkbox"
                  },
                  {
                    "name": "clickOnIndex",
                    "groupName": "Misc",
                    "title": "Click on index",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleX",
                    "groupName": "Misc",
                    "title": "Text area rectangle X",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleY",
                    "groupName": "Misc",
                    "title": "Text area rectangle Y",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleWidth",
                    "groupName": "Misc",
                    "title": "Text area rectangle width",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleHeight",
                    "groupName": "Misc",
                    "title": "Text area rectangle height",
                    "type": "string"
                  },
                  {
                    "name": "offsetX",
                    "groupName": "Misc",
                    "title": "Offset X",
                    "type": "string"
                  },
                  {
                    "name": "offsetY",
                    "groupName": "Misc",
                    "title": "Offset Y",
                    "type": "string"
                  },
                  {
                    "name": "clickManually",
                    "groupName": "Misc",
                    "title": "Click manually",
                    "type": "checkbox"
                  },
                  {
                    "name": "cursorPointX",
                    "groupName": "Misc",
                    "title": "Cursor point X",
                    "type": "string"
                  },
                  {
                    "name": "cursorPointY",
                    "groupName": "Misc",
                    "title": "Cursor point Y",
                    "type": "string"
                  },
                  {
                    "name": "mouseButton",
                    "groupName": "Misc",
                    "title": "Mouse button",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "Left",
                        "text": "Left"
                      },
                      {
                        "value": "Right",
                        "text": "Right"
                      },
                      {
                        "value": "Middle",
                        "text": "Middle"
                      },
                      {
                        "value": "XButton1",
                        "text": "X button1"
                      },
                      {
                        "value": "XButton2",
                        "text": "X button2"
                      },
                      {
                        "value": "HScroll",
                        "text": "H scroll"
                      },
                      {
                        "value": "VScroll",
                        "text": "V scroll"
                      }
                    ]
                  },
                  {
                    "name": "pressedKeys",
                    "groupName": "Misc",
                    "title": "Pressed keys",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "OCRSearchTextAndHover",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Search Text and Hover"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "searchString",
                    "groupName": "Misc",
                    "title": "Search string",
                    "type": "string"
                  },
                  {
                    "name": "ocrLang",
                    "groupName": "Misc",
                    "title": "OCR lang",
                    "type": "string"
                  },
                  {
                    "name": "isCaseSensitive",
                    "groupName": "Misc",
                    "title": "Is case sensitive",
                    "type": "checkbox"
                  },
                  {
                    "name": "clickOnIndex",
                    "groupName": "Misc",
                    "title": "Click on index",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleX",
                    "groupName": "Misc",
                    "title": "Text area rectangle X",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleY",
                    "groupName": "Misc",
                    "title": "Text area rectangle Y",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleWidth",
                    "groupName": "Misc",
                    "title": "Text area rectangle width",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleHeight",
                    "groupName": "Misc",
                    "title": "Text area rectangle height",
                    "type": "string"
                  },
                  {
                    "name": "offsetX",
                    "groupName": "Misc",
                    "title": "Offset X",
                    "type": "string"
                  },
                  {
                    "name": "offsetY",
                    "groupName": "Misc",
                    "title": "Offset Y",
                    "type": "string"
                  },
                  {
                    "name": "clickManually",
                    "groupName": "Misc",
                    "title": "Click manually",
                    "type": "checkbox"
                  },
                  {
                    "name": "cursorPointX",
                    "groupName": "Misc",
                    "title": "Cursor point X",
                    "type": "string"
                  },
                  {
                    "name": "cursorPointY",
                    "groupName": "Misc",
                    "title": "Cursor point Y",
                    "type": "string"
                  },
                  {
                    "name": "mouseButton",
                    "groupName": "Misc",
                    "title": "Mouse button",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "Left",
                        "text": "Left"
                      },
                      {
                        "value": "Right",
                        "text": "Right"
                      },
                      {
                        "value": "Middle",
                        "text": "Middle"
                      },
                      {
                        "value": "XButton1",
                        "text": "X button1"
                      },
                      {
                        "value": "XButton2",
                        "text": "X button2"
                      },
                      {
                        "value": "HScroll",
                        "text": "H scroll"
                      },
                      {
                        "value": "VScroll",
                        "text": "V scroll"
                      }
                    ]
                  },
                  {
                    "name": "pressedKeys",
                    "groupName": "Misc",
                    "title": "Pressed keys",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "OCRRecognizeAndGetText",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Recognize and Get Text"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "variableToSave",
                    "groupName": "Misc",
                    "title": "Variable to save",
                    "type": "string"
                  },
                  {
                    "name": "saveToVariableType",
                    "groupName": "Misc",
                    "title": "Save to variable type",
                    "type": "string"
                  },
                  {
                    "name": "searchString",
                    "groupName": "Misc",
                    "title": "Search string",
                    "type": "string"
                  },
                  {
                    "name": "ocrLang",
                    "groupName": "Misc",
                    "title": "OCR lang",
                    "type": "string"
                  },
                  {
                    "name": "isCaseSensitive",
                    "groupName": "Misc",
                    "title": "Is case sensitive",
                    "type": "checkbox"
                  },
                  {
                    "name": "clickOnIndex",
                    "groupName": "Misc",
                    "title": "Click on index",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleX",
                    "groupName": "Misc",
                    "title": "Text area rectangle X",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleY",
                    "groupName": "Misc",
                    "title": "Text area rectangle Y",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleWidth",
                    "groupName": "Misc",
                    "title": "Text area rectangle width",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleHeight",
                    "groupName": "Misc",
                    "title": "Text area rectangle height",
                    "type": "string"
                  },
                  {
                    "name": "offsetX",
                    "groupName": "Misc",
                    "title": "Offset X",
                    "type": "string"
                  },
                  {
                    "name": "offsetY",
                    "groupName": "Misc",
                    "title": "Offset Y",
                    "type": "string"
                  },
                  {
                    "name": "clickManually",
                    "groupName": "Misc",
                    "title": "Click manually",
                    "type": "checkbox"
                  },
                  {
                    "name": "cursorPointX",
                    "groupName": "Misc",
                    "title": "Cursor point X",
                    "type": "string"
                  },
                  {
                    "name": "cursorPointY",
                    "groupName": "Misc",
                    "title": "Cursor point Y",
                    "type": "string"
                  },
                  {
                    "name": "mouseButton",
                    "groupName": "Misc",
                    "title": "Mouse button",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "Left",
                        "text": "Left"
                      },
                      {
                        "value": "Right",
                        "text": "Right"
                      },
                      {
                        "value": "Middle",
                        "text": "Middle"
                      },
                      {
                        "value": "XButton1",
                        "text": "X button1"
                      },
                      {
                        "value": "XButton2",
                        "text": "X button2"
                      },
                      {
                        "value": "HScroll",
                        "text": "H scroll"
                      },
                      {
                        "value": "VScroll",
                        "text": "V scroll"
                      }
                    ]
                  },
                  {
                    "name": "pressedKeys",
                    "groupName": "Misc",
                    "title": "Pressed keys",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "OCRWaitForText",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Wait For Text"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "isAborted",
                    "groupName": "Misc",
                    "title": "Is aborted",
                    "type": "checkbox"
                  },
                  {
                    "name": "poolingInterval",
                    "groupName": "Misc",
                    "title": "Pooling interval",
                    "type": "string"
                  },
                  {
                    "name": "searchString",
                    "groupName": "Misc",
                    "title": "Search string",
                    "type": "string"
                  },
                  {
                    "name": "ocrLang",
                    "groupName": "Misc",
                    "title": "OCR lang",
                    "type": "string"
                  },
                  {
                    "name": "isCaseSensitive",
                    "groupName": "Misc",
                    "title": "Is case sensitive",
                    "type": "checkbox"
                  },
                  {
                    "name": "clickOnIndex",
                    "groupName": "Misc",
                    "title": "Click on index",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleX",
                    "groupName": "Misc",
                    "title": "Text area rectangle X",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleY",
                    "groupName": "Misc",
                    "title": "Text area rectangle Y",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleWidth",
                    "groupName": "Misc",
                    "title": "Text area rectangle width",
                    "type": "string"
                  },
                  {
                    "name": "textAreaRectangleHeight",
                    "groupName": "Misc",
                    "title": "Text area rectangle height",
                    "type": "string"
                  },
                  {
                    "name": "offsetX",
                    "groupName": "Misc",
                    "title": "Offset X",
                    "type": "string"
                  },
                  {
                    "name": "offsetY",
                    "groupName": "Misc",
                    "title": "Offset Y",
                    "type": "string"
                  },
                  {
                    "name": "clickManually",
                    "groupName": "Misc",
                    "title": "Click manually",
                    "type": "checkbox"
                  },
                  {
                    "name": "cursorPointX",
                    "groupName": "Misc",
                    "title": "Cursor point X",
                    "type": "string"
                  },
                  {
                    "name": "cursorPointY",
                    "groupName": "Misc",
                    "title": "Cursor point Y",
                    "type": "string"
                  },
                  {
                    "name": "mouseButton",
                    "groupName": "Misc",
                    "title": "Mouse button",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "Left",
                        "text": "Left"
                      },
                      {
                        "value": "Right",
                        "text": "Right"
                      },
                      {
                        "value": "Middle",
                        "text": "Middle"
                      },
                      {
                        "value": "XButton1",
                        "text": "X button1"
                      },
                      {
                        "value": "XButton2",
                        "text": "X button2"
                      },
                      {
                        "value": "HScroll",
                        "text": "H scroll"
                      },
                      {
                        "value": "VScroll",
                        "text": "V scroll"
                      }
                    ]
                  },
                  {
                    "name": "pressedKeys",
                    "groupName": "Misc",
                    "title": "Pressed keys",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "groupName": "Misc",
                    "title": "Name",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  },
                  {
                    "name": "className",
                    "groupName": "Misc",
                    "title": "Class name",
                    "type": "string"
                  },
                  {
                    "name": "automationId",
                    "groupName": "Misc",
                    "title": "Automation id",
                    "type": "string"
                  },
                  {
                    "name": "processName",
                    "groupName": "Misc",
                    "title": "Process name",
                    "type": "string"
                  },
                  {
                    "name": "windowTitle",
                    "groupName": "Misc",
                    "title": "Window title",
                    "type": "string"
                  },
                  {
                    "name": "windowHandle",
                    "groupName": "Misc",
                    "title": "Window handle",
                    "type": "string"
                  },
                  {
                    "name": "waitForElement",
                    "groupName": "Misc",
                    "title": "Wait for element",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "VariablesSetVariable",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set variable"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "variable",
                    "groupName": "Misc",
                    "title": "Variable",
                    "type": "string"
                  },
                  {
                    "name": "value",
                    "groupName": "Misc",
                    "title": "Value",
                    "type": "string"
                  },
                  {
                    "name": "typeOfVR",
                    "groupName": "Misc",
                    "title": "Type of VR",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "KeyboardKeyEvent",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Key Event"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "key",
                    "groupName": "Misc",
                    "title": "Key",
                    "type": "enum",
                    "values": [
                      {
                        "value": "None",
                        "text": "None"
                      },
                      {
                        "value": "LButton",
                        "text": "L button"
                      },
                      {
                        "value": "RButton",
                        "text": "R button"
                      },
                      {
                        "value": "Cancel",
                        "text": "Cancel"
                      },
                      {
                        "value": "MButton",
                        "text": "M button"
                      },
                      {
                        "value": "XButton1",
                        "text": "X button1"
                      },
                      {
                        "value": "XButton2",
                        "text": "X button2"
                      },
                      {
                        "value": "Backspace",
                        "text": "Backspace"
                      },
                      {
                        "value": "Tab",
                        "text": "Tab"
                      },
                      {
                        "value": "LineFeed",
                        "text": "Line feed"
                      },
                      {
                        "value": "Clear",
                        "text": "Clear"
                      },
                      {
                        "value": "Return",
                        "text": "Return"
                      },
                      {
                        "value": "Return",
                        "text": "Enter"
                      },
                      {
                        "value": "LShiftKey",
                        "text": "Shift"
                      },
                      {
                        "value": "LShiftKey",
                        "text": "L shift key"
                      },
                      {
                        "value": "LShiftKey",
                        "text": "R shift key"
                      },
                      {
                        "value": "Control",
                        "text": "Control"
                      },
                      {
                        "value": "Alt",
                        "text": "Alt"
                      },
                      {
                        "value": "Alt",
                        "text": "Menu"
                      },
                      {
                        "value": "Pause",
                        "text": "Pause"
                      },
                      {
                        "value": "Capital",
                        "text": "Capital"
                      },
                      {
                        "value": "Capital",
                        "text": "Caps lock"
                      },
                      {
                        "value": "HanguelMode",
                        "text": "Kana mode"
                      },
                      {
                        "value": "HanguelMode",
                        "text": "Hanguel mode"
                      },
                      {
                        "value": "HanguelMode",
                        "text": "Hangul mode"
                      },
                      {
                        "value": "JunjaMode",
                        "text": "Junja mode"
                      },
                      {
                        "value": "FinalMode",
                        "text": "Final mode"
                      },
                      {
                        "value": "HanjaMode",
                        "text": "Hanja mode"
                      },
                      {
                        "value": "HanjaMode",
                        "text": "Kanji mode"
                      },
                      {
                        "value": "Escape",
                        "text": "Escape"
                      },
                      {
                        "value": "IMEConvert",
                        "text": "IME convert"
                      },
                      {
                        "value": "IMENonconvert",
                        "text": "IME nonconvert"
                      },
                      {
                        "value": "IMEAccept",
                        "text": "IME accept"
                      },
                      {
                        "value": "IMEAccept",
                        "text": "IME aceept"
                      },
                      {
                        "value": "IMEModeChange",
                        "text": "IME mode change"
                      },
                      {
                        "value": "Space",
                        "text": "Space"
                      },
                      {
                        "value": "PageUp",
                        "text": "Page up"
                      },
                      {
                        "value": "PageUp",
                        "text": "Prior"
                      },
                      {
                        "value": "PageDown",
                        "text": "Page down"
                      },
                      {
                        "value": "PageDown",
                        "text": "Next"
                      },
                      {
                        "value": "End",
                        "text": "End"
                      },
                      {
                        "value": "Home",
                        "text": "Home"
                      },
                      {
                        "value": "Left",
                        "text": "Left"
                      },
                      {
                        "value": "Up",
                        "text": "Up"
                      },
                      {
                        "value": "Right",
                        "text": "Right"
                      },
                      {
                        "value": "Down",
                        "text": "Down"
                      },
                      {
                        "value": "Select",
                        "text": "Select"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Execute",
                        "text": "Execute"
                      },
                      {
                        "value": "PrintScreen",
                        "text": "Print screen"
                      },
                      {
                        "value": "PrintScreen",
                        "text": "Snapshot"
                      },
                      {
                        "value": "Insert",
                        "text": "Insert"
                      },
                      {
                        "value": "Delete",
                        "text": "Delete"
                      },
                      {
                        "value": "Help",
                        "text": "Help"
                      },
                      {
                        "value": "D0",
                        "text": "D0"
                      },
                      {
                        "value": "D1",
                        "text": "D1"
                      },
                      {
                        "value": "D2",
                        "text": "D2"
                      },
                      {
                        "value": "D3",
                        "text": "D3"
                      },
                      {
                        "value": "D4",
                        "text": "D4"
                      },
                      {
                        "value": "D5",
                        "text": "D5"
                      },
                      {
                        "value": "D6",
                        "text": "D6"
                      },
                      {
                        "value": "D7",
                        "text": "D7"
                      },
                      {
                        "value": "D8",
                        "text": "D8"
                      },
                      {
                        "value": "D9",
                        "text": "D9"
                      },
                      {
                        "value": "A",
                        "text": "A"
                      },
                      {
                        "value": "B",
                        "text": "B"
                      },
                      {
                        "value": "C",
                        "text": "C"
                      },
                      {
                        "value": "D",
                        "text": "D"
                      },
                      {
                        "value": "E",
                        "text": "E"
                      },
                      {
                        "value": "F",
                        "text": "F"
                      },
                      {
                        "value": "G",
                        "text": "G"
                      },
                      {
                        "value": "H",
                        "text": "H"
                      },
                      {
                        "value": "I",
                        "text": "I"
                      },
                      {
                        "value": "J",
                        "text": "J"
                      },
                      {
                        "value": "K",
                        "text": "K"
                      },
                      {
                        "value": "L",
                        "text": "L"
                      },
                      {
                        "value": "M",
                        "text": "M"
                      },
                      {
                        "value": "N",
                        "text": "N"
                      },
                      {
                        "value": "O",
                        "text": "O"
                      },
                      {
                        "value": "P",
                        "text": "P"
                      },
                      {
                        "value": "Q",
                        "text": "Q"
                      },
                      {
                        "value": "R",
                        "text": "R"
                      },
                      {
                        "value": "S",
                        "text": "S"
                      },
                      {
                        "value": "T",
                        "text": "T"
                      },
                      {
                        "value": "U",
                        "text": "U"
                      },
                      {
                        "value": "V",
                        "text": "V"
                      },
                      {
                        "value": "W",
                        "text": "W"
                      },
                      {
                        "value": "X",
                        "text": "X"
                      },
                      {
                        "value": "Y",
                        "text": "Y"
                      },
                      {
                        "value": "Z",
                        "text": "Z"
                      },
                      {
                        "value": "LWin",
                        "text": "L win"
                      },
                      {
                        "value": "RWin",
                        "text": "R win"
                      },
                      {
                        "value": "Apps",
                        "text": "Apps"
                      },
                      {
                        "value": "Sleep",
                        "text": "Sleep"
                      },
                      {
                        "value": "NumPad0",
                        "text": "Num pad0"
                      },
                      {
                        "value": "NumPad1",
                        "text": "Num pad1"
                      },
                      {
                        "value": "NumPad2",
                        "text": "Num pad2"
                      },
                      {
                        "value": "NumPad3",
                        "text": "Num pad3"
                      },
                      {
                        "value": "NumPad4",
                        "text": "Num pad4"
                      },
                      {
                        "value": "NumPad5",
                        "text": "Num pad5"
                      },
                      {
                        "value": "NumPad6",
                        "text": "Num pad6"
                      },
                      {
                        "value": "NumPad7",
                        "text": "Num pad7"
                      },
                      {
                        "value": "NumPad8",
                        "text": "Num pad8"
                      },
                      {
                        "value": "NumPad9",
                        "text": "Num pad9"
                      },
                      {
                        "value": "Multiply",
                        "text": "Multiply"
                      },
                      {
                        "value": "Add",
                        "text": "Add"
                      },
                      {
                        "value": "Separator",
                        "text": "Separator"
                      },
                      {
                        "value": "Subtract",
                        "text": "Subtract"
                      },
                      {
                        "value": "Decimal",
                        "text": "Decimal"
                      },
                      {
                        "value": "Divide",
                        "text": "Divide"
                      },
                      {
                        "value": "F1",
                        "text": "F1"
                      },
                      {
                        "value": "F2",
                        "text": "F2"
                      },
                      {
                        "value": "F3",
                        "text": "F3"
                      },
                      {
                        "value": "F4",
                        "text": "F4"
                      },
                      {
                        "value": "F5",
                        "text": "F5"
                      },
                      {
                        "value": "F6",
                        "text": "F6"
                      },
                      {
                        "value": "F7",
                        "text": "F7"
                      },
                      {
                        "value": "F8",
                        "text": "F8"
                      },
                      {
                        "value": "F9",
                        "text": "F9"
                      },
                      {
                        "value": "F10",
                        "text": "F10"
                      },
                      {
                        "value": "F11",
                        "text": "F11"
                      },
                      {
                        "value": "F12",
                        "text": "F12"
                      },
                      {
                        "value": "F13",
                        "text": "F13"
                      },
                      {
                        "value": "F14",
                        "text": "F14"
                      },
                      {
                        "value": "F15",
                        "text": "F15"
                      },
                      {
                        "value": "F16",
                        "text": "F16"
                      },
                      {
                        "value": "F17",
                        "text": "F17"
                      },
                      {
                        "value": "F18",
                        "text": "F18"
                      },
                      {
                        "value": "F19",
                        "text": "F19"
                      },
                      {
                        "value": "F20",
                        "text": "F20"
                      },
                      {
                        "value": "F21",
                        "text": "F21"
                      },
                      {
                        "value": "F22",
                        "text": "F22"
                      },
                      {
                        "value": "F23",
                        "text": "F23"
                      },
                      {
                        "value": "F24",
                        "text": "F24"
                      },
                      {
                        "value": "NumLock",
                        "text": "Num lock"
                      },
                      {
                        "value": "Scroll",
                        "text": "Scroll"
                      },
                      {
                        "value": "LShift",
                        "text": "L shift"
                      },
                      {
                        "value": "RShift",
                        "text": "R shift"
                      },
                      {
                        "value": "LControlKey",
                        "text": "L control"
                      },
                      {
                        "value": "LControlKey",
                        "text": "L control key"
                      },
                      {
                        "value": "RControl",
                        "text": "R control"
                      },
                      {
                        "value": "RControl",
                        "text": "R control key"
                      },
                      {
                        "value": "LAlt",
                        "text": "L alt"
                      },
                      {
                        "value": "LAlt",
                        "text": "L menu"
                      },
                      {
                        "value": "RMenu",
                        "text": "R menu"
                      },
                      {
                        "value": "RMenu",
                        "text": "R alt"
                      },
                      {
                        "value": "BrowserBack",
                        "text": "Browser back"
                      },
                      {
                        "value": "BrowserForward",
                        "text": "Browser forward"
                      },
                      {
                        "value": "BrowserRefresh",
                        "text": "Browser refresh"
                      },
                      {
                        "value": "BrowserStop",
                        "text": "Browser stop"
                      },
                      {
                        "value": "BrowserSearch",
                        "text": "Browser search"
                      },
                      {
                        "value": "BrowserFavorites",
                        "text": "Browser favorites"
                      },
                      {
                        "value": "BrowserHome",
                        "text": "Browser home"
                      },
                      {
                        "value": "VolumeMute",
                        "text": "Volume mute"
                      },
                      {
                        "value": "VolumeDown",
                        "text": "Volume down"
                      },
                      {
                        "value": "VolumeUp",
                        "text": "Volume up"
                      },
                      {
                        "value": "MediaNextTrack",
                        "text": "Media next track"
                      },
                      {
                        "value": "MediaPreviousTrack",
                        "text": "Media previous track"
                      },
                      {
                        "value": "MediaStop",
                        "text": "Media stop"
                      },
                      {
                        "value": "MediaPlayPause",
                        "text": "Media play pause"
                      },
                      {
                        "value": "LaunchMail",
                        "text": "Launch mail"
                      },
                      {
                        "value": "SelectMedia",
                        "text": "Select media"
                      },
                      {
                        "value": "LaunchApplication1",
                        "text": "Launch application1"
                      },
                      {
                        "value": "LaunchApplication2",
                        "text": "Launch application2"
                      },
                      {
                        "value": "OemSemicolon",
                        "text": "Oem semicolon"
                      },
                      {
                        "value": "OemSemicolon",
                        "text": "Oem1"
                      },
                      {
                        "value": "Oemplus",
                        "text": "Oemplus"
                      },
                      {
                        "value": "Oemcomma",
                        "text": "Oemcomma"
                      },
                      {
                        "value": "OemMinus",
                        "text": "Oem minus"
                      },
                      {
                        "value": "OemPeriod",
                        "text": "Oem period"
                      },
                      {
                        "value": "Oem2",
                        "text": "Oem question"
                      },
                      {
                        "value": "Oem2",
                        "text": "Oem2"
                      },
                      {
                        "value": "Oemtilde",
                        "text": "Oemtilde"
                      },
                      {
                        "value": "Oemtilde",
                        "text": "Oem3"
                      },
                      {
                        "value": "OemOpenBrackets",
                        "text": "Oem open brackets"
                      },
                      {
                        "value": "OemOpenBrackets",
                        "text": "Oem4"
                      },
                      {
                        "value": "Oem5",
                        "text": "Oem pipe"
                      },
                      {
                        "value": "Oem5",
                        "text": "Oem5"
                      },
                      {
                        "value": "OemCloseBrackets",
                        "text": "Oem close brackets"
                      },
                      {
                        "value": "OemCloseBrackets",
                        "text": "Oem6"
                      },
                      {
                        "value": "OemQuotes",
                        "text": "Oem quotes"
                      },
                      {
                        "value": "OemQuotes",
                        "text": "Oem7"
                      },
                      {
                        "value": "Oem8",
                        "text": "Oem8"
                      },
                      {
                        "value": "OemBackslash",
                        "text": "Oem backslash"
                      },
                      {
                        "value": "OemBackslash",
                        "text": "Oem102"
                      },
                      {
                        "value": "ProcessKey",
                        "text": "Process key"
                      },
                      {
                        "value": "Packet",
                        "text": "Packet"
                      },
                      {
                        "value": "Attn",
                        "text": "Attn"
                      },
                      {
                        "value": "Crsel",
                        "text": "Crsel"
                      },
                      {
                        "value": "Exsel",
                        "text": "Exsel"
                      },
                      {
                        "value": "EraseEof",
                        "text": "Erase eof"
                      },
                      {
                        "value": "Play",
                        "text": "Play"
                      },
                      {
                        "value": "Zoom",
                        "text": "Zoom"
                      },
                      {
                        "value": "NoName",
                        "text": "No name"
                      },
                      {
                        "value": "Pa1",
                        "text": "Pa1"
                      },
                      {
                        "value": "OemClear",
                        "text": "Oem clear"
                      }
                    ]
                  },
                  {
                    "name": "status",
                    "groupName": "Misc",
                    "title": "Status",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Up",
                        "text": "Up"
                      },
                      {
                        "value": "Down",
                        "text": "Down"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "KeyboardPressKey",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Press Key"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "keys",
                    "groupName": "Misc",
                    "title": "Keys",
                    "type": "keys"
                  },
                  {
                    "name": "isCombination",
                    "groupName": "Misc",
                    "title": "Is combination",
                    "type": "checkbox"
                  },
                  {
                    "name": "keyPressDelay",
                    "groupName": "Misc",
                    "title": "Key press delay",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ClipboardGetClipboard",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Get Clipboard"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "variableType",
                    "groupName": "Misc",
                    "title": "Variable type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  },
                  {
                    "name": "variableName",
                    "groupName": "Misc",
                    "title": "Variable name",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ClipboardSetClipboard",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Clipboard"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "value",
                    "groupName": "Misc",
                    "title": "Value",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ClipboardClearClipboard",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Clear Clipboard"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "FileAppendFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Append File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileCopyFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Copy File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceFilePath",
                    "groupName": "Misc",
                    "title": "Source file path",
                    "type": "string"
                  },
                  {
                    "name": "destinationFilePath",
                    "groupName": "Misc",
                    "title": "Destination file path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileCreateShortcut",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Create Shortcut"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceFilePath",
                    "groupName": "Misc",
                    "title": "Source file path",
                    "type": "string"
                  },
                  {
                    "name": "destinationFilePath",
                    "groupName": "Misc",
                    "title": "Destination file path",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "iconLocation",
                    "groupName": "Misc",
                    "title": "Icon location",
                    "type": "string"
                  },
                  {
                    "name": "arguments",
                    "groupName": "Misc",
                    "title": "Arguments",
                    "type": "string"
                  },
                  {
                    "name": "hotkey",
                    "groupName": "Misc",
                    "title": "Hotkey",
                    "type": "string"
                  },
                  {
                    "name": "relativePath",
                    "groupName": "Misc",
                    "title": "Relative path",
                    "type": "string"
                  },
                  {
                    "name": "workingDirectory",
                    "groupName": "Misc",
                    "title": "Working directory",
                    "type": "string"
                  },
                  {
                    "name": "windowStyle",
                    "groupName": "Misc",
                    "title": "Window style",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileDeleteFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Delete File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileDownloadFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Download File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  },
                  {
                    "name": "url",
                    "groupName": "Misc",
                    "title": "Url",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileEmptyRecycleBin",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Empty Recycle Bin"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "FileFileExists",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "File Exists"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  },
                  {
                    "name": "result",
                    "groupName": "Misc",
                    "title": "Result",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileGetFiles",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Get Files"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  },
                  {
                    "name": "fileFilter",
                    "groupName": "Misc",
                    "title": "File filter",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "FileMoveFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Move File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceFilePath",
                    "groupName": "Misc",
                    "title": "Source file path",
                    "type": "string"
                  },
                  {
                    "name": "destinationFilePath",
                    "groupName": "Misc",
                    "title": "Destination file path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileOpenFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Open File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileReadFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Read File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  },
                  {
                    "name": "result",
                    "groupName": "Misc",
                    "title": "Result",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileRenameFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Rename File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  },
                  {
                    "name": "newName",
                    "groupName": "Misc",
                    "title": "New name",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileTouchFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Touch File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileArchiveExtract",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Archive - Extract"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceFilePath",
                    "groupName": "Misc",
                    "title": "Source file path",
                    "type": "string"
                  },
                  {
                    "name": "destinationFolderPath",
                    "groupName": "Misc",
                    "title": "Destination folder path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileWaitForFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Wait For File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  },
                  {
                    "name": "waitForFileTime",
                    "groupName": "Misc",
                    "title": "Wait for file time",
                    "type": "string"
                  },
                  {
                    "name": "throwException",
                    "groupName": "Misc",
                    "title": "Throw exception",
                    "type": "checkbox"
                  },
                  {
                    "name": "result",
                    "groupName": "Misc",
                    "title": "Result",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileWriteFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Write File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "filePath",
                    "groupName": "Misc",
                    "title": "File path",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "groupName": "Misc",
                    "title": "Text",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FileArchiveCompress",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Archive - Compress"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "fileFilter",
                    "groupName": "Misc",
                    "title": "File filter",
                    "type": "additional"
                  },
                  {
                    "name": "compressedFilePath",
                    "groupName": "Misc",
                    "title": "Compressed file path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FolderCopyFolder",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Copy Folder"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceFolder",
                    "groupName": "Misc",
                    "title": "Source folder",
                    "type": "string"
                  },
                  {
                    "name": "destinationFolder",
                    "groupName": "Misc",
                    "title": "Destination folder",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FolderCreateFolder",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Create Folder"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "folderPath",
                    "groupName": "Misc",
                    "title": "Folder path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FolderDeleteFolder",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Delete Folder"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "folderPath",
                    "groupName": "Misc",
                    "title": "Folder path",
                    "type": "string"
                  },
                  {
                    "name": "recursive",
                    "groupName": "Misc",
                    "title": "Recursive",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "FolderEmptyFolder",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Empty Folder"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "folderPath",
                    "groupName": "Misc",
                    "title": "Folder path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FolderFolderExists",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Folder Exists"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "folderPath",
                    "groupName": "Misc",
                    "title": "Folder path",
                    "type": "string"
                  },
                  {
                    "name": "result",
                    "groupName": "Misc",
                    "title": "Result",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FolderGetFolders",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Get Folders"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "folderPath",
                    "groupName": "Misc",
                    "title": "Folder path",
                    "type": "string"
                  },
                  {
                    "name": "folderFilter",
                    "groupName": "Misc",
                    "title": "Folder filter",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "FolderMoveFolder",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Move Folder"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceFolder",
                    "groupName": "Misc",
                    "title": "Source folder",
                    "type": "string"
                  },
                  {
                    "name": "destinationFolder",
                    "groupName": "Misc",
                    "title": "Destination folder",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FolderOpenFolder",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Open Folder"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "folderPath",
                    "groupName": "Misc",
                    "title": "Folder path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FolderRenameFolder",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Rename Folder"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "folderPath",
                    "groupName": "Misc",
                    "title": "Folder path",
                    "type": "string"
                  },
                  {
                    "name": "newName",
                    "groupName": "Misc",
                    "title": "New name",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FolderTouchFolder",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Touch Folder"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "folderPath",
                    "groupName": "Misc",
                    "title": "Folder path",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "FolderWaitForFolder",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Wait For Folder"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "folderPath",
                    "groupName": "Misc",
                    "title": "Folder path",
                    "type": "string"
                  },
                  {
                    "name": "waitForFolderTime",
                    "groupName": "Misc",
                    "title": "Wait for folder time",
                    "type": "string"
                  },
                  {
                    "name": "throwException",
                    "groupName": "Misc",
                    "title": "Throw exception",
                    "type": "checkbox"
                  },
                  {
                    "name": "result",
                    "groupName": "Misc",
                    "title": "Result",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ListColumnClear",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Column - Clear"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListColumnCreate",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Column - Create"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListColumnDelete",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Column - Delete"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListColumnDuplicate",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Column - Duplicate"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListColumnExists",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Column - Exists"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "result",
                    "groupName": "Misc",
                    "title": "Result",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ListColumnMove",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Column - Move"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListColumnRename",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Column - Rename"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListRowAdd",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Row - Add"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListRowClear",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Row - Clear"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListRowDelete",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Row - Delete"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListRowInsert",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Row - Insert"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListRowMove",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Row - Move"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListRowUpdate",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Row - Update"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListClear",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Clear"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListCreate",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Create"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListDelete",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Delete"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListDistinct",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Distinct"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListDuplicate",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Duplicate"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListExists",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Exists"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "result",
                    "groupName": "Misc",
                    "title": "Result",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ListGetInfo",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Get Info"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "result",
                    "groupName": "Misc",
                    "title": "Result",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ListMerge",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Merge"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListRename",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Rename"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListReverse",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Reverse"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListSave",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Save"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListSetValue",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Set value"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListShuffle",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Shuffle"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListSort",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Sort"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListSubtract",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Subtract"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ListUpdate",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "List - Update"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ExcelNewExcel",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "New Excel"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "displayAlerts",
                    "groupName": "Misc",
                    "title": "Display alerts",
                    "type": "checkbox"
                  },
                  {
                    "name": "isVisible",
                    "groupName": "Misc",
                    "title": "Is visible",
                    "type": "checkbox"
                  },
                  {
                    "name": "isInteractive",
                    "groupName": "Misc",
                    "title": "Is interactive",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitForReady",
                    "groupName": "Misc",
                    "title": "Wait for ready",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelAttachToExcel",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Attach to Excel"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "displayAlerts",
                    "groupName": "Misc",
                    "title": "Display alerts",
                    "type": "checkbox"
                  },
                  {
                    "name": "isVisible",
                    "groupName": "Misc",
                    "title": "Is visible",
                    "type": "checkbox"
                  },
                  {
                    "name": "isInteractive",
                    "groupName": "Misc",
                    "title": "Is interactive",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitForReady",
                    "groupName": "Misc",
                    "title": "Wait for ready",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelQuitExcel",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Quit Excel"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ExcelSetExcelVisibility",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Excel Visibility"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "isVisible",
                    "groupName": "Misc",
                    "title": "Is visible",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "ExcelSetExcelInteractivity",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Excel Interactivity"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "isInteractive",
                    "groupName": "Misc",
                    "title": "Is interactive",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "ExcelSetDisplayAlerts",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Display Alerts"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "displayAlerts",
                    "groupName": "Misc",
                    "title": "Display alerts",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "ExcelSetFullScreenMode",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Full Screen Mode"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "fullScreen",
                    "groupName": "Misc",
                    "title": "Full screen",
                    "type": "checkbox"
                  }
                ]
              },
              {
                "type": "ExcelCellActivateCell",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Activate Cell"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "address",
                    "groupName": "Misc",
                    "title": "Address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellClearCell",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Clear Cell"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "address",
                    "groupName": "Misc",
                    "title": "Address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellCopyCell",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Copy Cell"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceAddress",
                    "groupName": "Misc",
                    "title": "Source address",
                    "type": "string"
                  },
                  {
                    "name": "destAddress",
                    "groupName": "Misc",
                    "title": "Dest address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellCutCell",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Cut Cell"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceAddress",
                    "groupName": "Misc",
                    "title": "Source address",
                    "type": "string"
                  },
                  {
                    "name": "destAddress",
                    "groupName": "Misc",
                    "title": "Dest address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellDeleteCell",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Delete Cell"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "address",
                    "groupName": "Misc",
                    "title": "Address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellGetCellValue",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Get Cell value"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "address",
                    "groupName": "Misc",
                    "title": "Address",
                    "type": "string"
                  },
                  {
                    "name": "variableType",
                    "groupName": "Misc",
                    "title": "Variable type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  },
                  {
                    "name": "variableName",
                    "groupName": "Misc",
                    "title": "Variable name",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellInsertCell",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Insert Cell"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "address",
                    "groupName": "Misc",
                    "title": "Address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellPasteToCell",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Paste to Cell"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "address",
                    "groupName": "Misc",
                    "title": "Address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellSelectAddress",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Select Address"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "address",
                    "groupName": "Misc",
                    "title": "Address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellSelectAllCells",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Select all Cells"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ExcelCellSetCellValue",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Cell value"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "address",
                    "groupName": "Misc",
                    "title": "Address",
                    "type": "string"
                  },
                  {
                    "name": "value",
                    "groupName": "Misc",
                    "title": "Value",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellUnmergeCells",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Unmerge Cells"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "address",
                    "groupName": "Misc",
                    "title": "Address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelCellMergeCells",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Merge Cells"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceAddress",
                    "groupName": "Misc",
                    "title": "Source address",
                    "type": "string"
                  },
                  {
                    "name": "destAddress",
                    "groupName": "Misc",
                    "title": "Dest address",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelRowClearRow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Clear Row"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "row",
                    "groupName": "Misc",
                    "title": "Row",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelRowCopyRow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Copy Row"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceRow",
                    "groupName": "Misc",
                    "title": "Source row",
                    "type": "string"
                  },
                  {
                    "name": "destRow",
                    "groupName": "Misc",
                    "title": "Dest row",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelRowCutRow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Cut Row"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceRow",
                    "groupName": "Misc",
                    "title": "Source row",
                    "type": "string"
                  },
                  {
                    "name": "destRow",
                    "groupName": "Misc",
                    "title": "Dest row",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelRowDeleteRow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Delete Row"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "row",
                    "groupName": "Misc",
                    "title": "Row",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelRowInsertRow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Insert Row"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "row",
                    "groupName": "Misc",
                    "title": "Row",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelRowMergeRows",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Merge Rows"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceRow",
                    "groupName": "Misc",
                    "title": "Source row",
                    "type": "string"
                  },
                  {
                    "name": "destRow",
                    "groupName": "Misc",
                    "title": "Dest row",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelRowUnmergeRows",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Unmerge Rows"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "row",
                    "groupName": "Misc",
                    "title": "Row",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelRowSetRowValue",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Row value"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "row",
                    "groupName": "Misc",
                    "title": "Row",
                    "type": "string"
                  },
                  {
                    "name": "value",
                    "groupName": "Misc",
                    "title": "Value",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelRowSelectRow",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Select Row"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "row",
                    "groupName": "Misc",
                    "title": "Row",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelColumnClearColumn",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Clear Column"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "column",
                    "groupName": "Misc",
                    "title": "Column",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelColumnCopyColumn",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Copy Column"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceColumn",
                    "groupName": "Misc",
                    "title": "Source column",
                    "type": "string"
                  },
                  {
                    "name": "destColumn",
                    "groupName": "Misc",
                    "title": "Dest column",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelColumnCutColumn",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Cut Column"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceColumn",
                    "groupName": "Misc",
                    "title": "Source column",
                    "type": "string"
                  },
                  {
                    "name": "destColumn",
                    "groupName": "Misc",
                    "title": "Dest column",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelColumnDeleteColumn",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Delete Column"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "column",
                    "groupName": "Misc",
                    "title": "Column",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelColumnInsertColumn",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Insert Column"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "column",
                    "groupName": "Misc",
                    "title": "Column",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelColumnMergeColumns",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Merge Columns"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceColumn",
                    "groupName": "Misc",
                    "title": "Source column",
                    "type": "string"
                  },
                  {
                    "name": "destColumn",
                    "groupName": "Misc",
                    "title": "Dest column",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelColumnUnmergeColumns",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Unmerge Columns"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "column",
                    "groupName": "Misc",
                    "title": "Column",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelColumnSetColumnValue",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Column value"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "column",
                    "groupName": "Misc",
                    "title": "Column",
                    "type": "string"
                  },
                  {
                    "name": "value",
                    "groupName": "Misc",
                    "title": "Value",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelColumnSelectColumn",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Select Column"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "column",
                    "groupName": "Misc",
                    "title": "Column",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetActivateSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Activate Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetCopySheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Copy Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sourceSheet",
                    "groupName": "Misc",
                    "title": "Source sheet",
                    "type": "string"
                  },
                  {
                    "name": "destSheet",
                    "groupName": "Misc",
                    "title": "Dest sheet",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetCreateSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Create Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetDeleteSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Delete Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetHideSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Hide Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetMoveSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Move Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  },
                  {
                    "name": "afterSheet",
                    "groupName": "Misc",
                    "title": "After sheet",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetProtectSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Protect Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  },
                  {
                    "name": "password",
                    "groupName": "Misc",
                    "title": "Password",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetRenameSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Rename Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  },
                  {
                    "name": "newName",
                    "groupName": "Misc",
                    "title": "New name",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetSelectAllSheets",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Select all Sheets"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ExcelSheetSelectSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Select Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetSetPageOrientation",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set page orientation"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  },
                  {
                    "name": "orientation",
                    "groupName": "Misc",
                    "title": "Orientation",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetShowSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Show Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelSheetUnprotectSheet",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Unprotect Sheet"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "sheet",
                    "groupName": "Misc",
                    "title": "Sheet",
                    "type": "string"
                  },
                  {
                    "name": "password",
                    "groupName": "Misc",
                    "title": "Password",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookActivateWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Activate Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookCloseWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Close Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookCloseWorkbooks",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Close Workbooks"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookCreateWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Create Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookFreezeWorkbookPanes",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Freeze Workbook Panes"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookGetInfoWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Get Info Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  },
                  {
                    "name": "info",
                    "groupName": "Misc",
                    "title": "Info",
                    "type": "string"
                  },
                  {
                    "name": "variableType",
                    "groupName": "Misc",
                    "title": "Variable type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  },
                  {
                    "name": "variableName",
                    "groupName": "Misc",
                    "title": "Variable name",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookOpenWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Open Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "fileName",
                    "groupName": "Misc",
                    "title": "File name",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookPrintWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Print Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookProtectWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Protect Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  },
                  {
                    "name": "password",
                    "groupName": "Misc",
                    "title": "Password",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookSaveAsWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Save as Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  },
                  {
                    "name": "fileName",
                    "groupName": "Misc",
                    "title": "File name",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookSaveCopyAsWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Save copy as Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  },
                  {
                    "name": "fileName",
                    "groupName": "Misc",
                    "title": "File name",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookSaveWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Save Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookUnfreezeWorkbookPanes",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Unfreeze Workbook Panes"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookUnprotectWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Unprotect Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  },
                  {
                    "name": "password",
                    "groupName": "Misc",
                    "title": "Password",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelWorkbookZoomWorkbook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Zoom Workbook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "workbook",
                    "groupName": "Misc",
                    "title": "Workbook",
                    "type": "string"
                  },
                  {
                    "name": "zoom",
                    "groupName": "Misc",
                    "title": "Zoom",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "ExcelMacrosRunMacro",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Run Macro"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "macroName",
                    "groupName": "Misc",
                    "title": "Macro name",
                    "type": "string"
                  },
                  {
                    "name": "arguments",
                    "groupName": "Misc",
                    "title": "Arguments",
                    "type": "string"
                  },
                  {
                    "name": "argumentDelimiter",
                    "groupName": "Misc",
                    "title": "Argument delimiter",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "OutlookStartOutlook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Start Outlook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "waitForReady",
                    "groupName": "Misc",
                    "title": "Wait for ready",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "OutlookCloseOutlook",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Close Outlook"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "OutlookGetMessage",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Get message"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "messageID",
                    "groupName": "Misc",
                    "title": "Message ID",
                    "type": "string"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "OutlookGetMessages",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Get messages"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "emailAccount",
                    "groupName": "Misc",
                    "title": "Email account",
                    "type": "string"
                  },
                  {
                    "name": "folderName",
                    "groupName": "Misc",
                    "title": "Folder name",
                    "type": "string"
                  },
                  {
                    "name": "onlyUnread",
                    "groupName": "Misc",
                    "title": "Only unread",
                    "type": "checkbox"
                  },
                  {
                    "name": "limit",
                    "groupName": "Misc",
                    "title": "Limit",
                    "type": "string"
                  },
                  {
                    "name": "messageID",
                    "groupName": "Misc",
                    "title": "Message ID",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "OutlookSendMessage",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Send message"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "emailAccount",
                    "groupName": "Misc",
                    "title": "Email account",
                    "type": "string"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "OutlookForwardMessage",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Forward message"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "messageID",
                    "groupName": "Misc",
                    "title": "Message ID",
                    "type": "string"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "OutlookReplyToMessage",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Reply to message"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "messageID",
                    "groupName": "Misc",
                    "title": "Message ID",
                    "type": "string"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  }
                ]
              },
              {
                "type": "OutlookSaveMessage",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Save message"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "messageID",
                    "groupName": "Misc",
                    "title": "Message ID",
                    "type": "string"
                  },
                  {
                    "name": "saveFolder",
                    "groupName": "Misc",
                    "title": "Save folder",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "OutlookDisplayMessage",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Display message"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "messageID",
                    "groupName": "Misc",
                    "title": "Message ID",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroOpenBrowser",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Open Browser"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroLaunchNewInstance",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Launch New Instance"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroCheckedElement",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Checked Element"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "elementPath",
                    "groupName": "Misc",
                    "title": "Element path",
                    "type": "string"
                  },
                  {
                    "name": "elementFrame",
                    "groupName": "Misc",
                    "title": "Element frame",
                    "type": "string"
                  },
                  {
                    "name": "elementPathType",
                    "groupName": "Misc",
                    "title": "Element path type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Relative",
                        "text": "Relative"
                      },
                      {
                        "value": "Search",
                        "text": "Search"
                      },
                      {
                        "value": "Position",
                        "text": "Position"
                      }
                    ]
                  },
                  {
                    "name": "state",
                    "groupName": "Misc",
                    "title": "State",
                    "type": "checkbox"
                  },
                  {
                    "name": "searchSelector",
                    "groupName": "Misc",
                    "title": "Search selector",
                    "type": "string"
                  },
                  {
                    "name": "searchText",
                    "groupName": "Misc",
                    "title": "Search text",
                    "type": "string"
                  },
                  {
                    "name": "searchAttribute",
                    "groupName": "Misc",
                    "title": "Search attribute",
                    "type": "string"
                  },
                  {
                    "name": "searchPosition",
                    "groupName": "Misc",
                    "title": "Search position",
                    "type": "string"
                  },
                  {
                    "name": "waitElement",
                    "groupName": "Misc",
                    "title": "Wait element",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitTimeout",
                    "groupName": "Misc",
                    "title": "Wait timeout",
                    "type": "number"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroClickElement",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Click Element"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "elementPath",
                    "groupName": "Misc",
                    "title": "Element path",
                    "type": "string"
                  },
                  {
                    "name": "elementFrame",
                    "groupName": "Misc",
                    "title": "Element frame",
                    "type": "string"
                  },
                  {
                    "name": "x",
                    "groupName": "Misc",
                    "title": "X",
                    "type": "string"
                  },
                  {
                    "name": "y",
                    "groupName": "Misc",
                    "title": "Y",
                    "type": "string"
                  },
                  {
                    "name": "left",
                    "groupName": "Misc",
                    "title": "Left",
                    "type": "number"
                  },
                  {
                    "name": "top",
                    "groupName": "Misc",
                    "title": "Top",
                    "type": "number"
                  },
                  {
                    "name": "width",
                    "groupName": "Misc",
                    "title": "Width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "groupName": "Misc",
                    "title": "Height",
                    "type": "number"
                  },
                  {
                    "name": "elementPathType",
                    "groupName": "Misc",
                    "title": "Element path type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Relative",
                        "text": "Relative"
                      },
                      {
                        "value": "Search",
                        "text": "Search"
                      },
                      {
                        "value": "Position",
                        "text": "Position"
                      }
                    ]
                  },
                  {
                    "name": "searchSelector",
                    "groupName": "Misc",
                    "title": "Search selector",
                    "type": "string"
                  },
                  {
                    "name": "searchText",
                    "groupName": "Misc",
                    "title": "Search text",
                    "type": "string"
                  },
                  {
                    "name": "searchAttribute",
                    "groupName": "Misc",
                    "title": "Search attribute",
                    "type": "string"
                  },
                  {
                    "name": "searchPosition",
                    "groupName": "Misc",
                    "title": "Search position",
                    "type": "string"
                  },
                  {
                    "name": "waitElement",
                    "groupName": "Misc",
                    "title": "Wait element",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitTimeout",
                    "groupName": "Misc",
                    "title": "Wait timeout",
                    "type": "number"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroCopyLink",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Copy Link"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "textValue",
                    "groupName": "Misc",
                    "title": "Text value",
                    "type": "additional"
                  },
                  {
                    "name": "hideValue",
                    "groupName": "Misc",
                    "title": "Hide value",
                    "type": "checkbox"
                  },
                  {
                    "name": "saveToVariableType",
                    "groupName": "Misc",
                    "title": "Save to variable type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  },
                  {
                    "name": "jobVariableKey",
                    "groupName": "Misc",
                    "title": "Job variable key",
                    "type": "string"
                  },
                  {
                    "name": "userVariableKey",
                    "groupName": "Misc",
                    "title": "User variable key",
                    "type": "string"
                  },
                  {
                    "name": "objectType",
                    "groupName": "Misc",
                    "title": "Object type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "String",
                        "text": "String"
                      },
                      {
                        "value": "Int32",
                        "text": "Int32"
                      },
                      {
                        "value": "Double",
                        "text": "Double"
                      },
                      {
                        "value": "Boolean",
                        "text": "Boolean"
                      },
                      {
                        "value": "List",
                        "text": "List"
                      }
                    ]
                  },
                  {
                    "name": "elementPath",
                    "groupName": "Misc",
                    "title": "Element path",
                    "type": "string"
                  },
                  {
                    "name": "elementFrame",
                    "groupName": "Misc",
                    "title": "Element frame",
                    "type": "string"
                  },
                  {
                    "name": "x",
                    "groupName": "Misc",
                    "title": "X",
                    "type": "string"
                  },
                  {
                    "name": "y",
                    "groupName": "Misc",
                    "title": "Y",
                    "type": "string"
                  },
                  {
                    "name": "left",
                    "groupName": "Misc",
                    "title": "Left",
                    "type": "number"
                  },
                  {
                    "name": "top",
                    "groupName": "Misc",
                    "title": "Top",
                    "type": "number"
                  },
                  {
                    "name": "width",
                    "groupName": "Misc",
                    "title": "Width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "groupName": "Misc",
                    "title": "Height",
                    "type": "number"
                  },
                  {
                    "name": "elementPathType",
                    "groupName": "Misc",
                    "title": "Element path type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Relative",
                        "text": "Relative"
                      },
                      {
                        "value": "Search",
                        "text": "Search"
                      },
                      {
                        "value": "Position",
                        "text": "Position"
                      }
                    ]
                  },
                  {
                    "name": "searchSelector",
                    "groupName": "Misc",
                    "title": "Search selector",
                    "type": "string"
                  },
                  {
                    "name": "searchText",
                    "groupName": "Misc",
                    "title": "Search text",
                    "type": "string"
                  },
                  {
                    "name": "searchAttribute",
                    "groupName": "Misc",
                    "title": "Search attribute",
                    "type": "string"
                  },
                  {
                    "name": "searchPosition",
                    "groupName": "Misc",
                    "title": "Search position",
                    "type": "string"
                  },
                  {
                    "name": "waitElement",
                    "groupName": "Misc",
                    "title": "Wait element",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitTimeout",
                    "groupName": "Misc",
                    "title": "Wait timeout",
                    "type": "number"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroCopyValue",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Copy Value"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "textValue",
                    "groupName": "Misc",
                    "title": "Text value",
                    "type": "additional"
                  },
                  {
                    "name": "hideValue",
                    "groupName": "Misc",
                    "title": "Hide value",
                    "type": "checkbox"
                  },
                  {
                    "name": "saveToVariableType",
                    "groupName": "Misc",
                    "title": "Save to variable type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  },
                  {
                    "name": "jobVariableKey",
                    "groupName": "Misc",
                    "title": "Job variable key",
                    "type": "string"
                  },
                  {
                    "name": "userVariableKey",
                    "groupName": "Misc",
                    "title": "User variable key",
                    "type": "string"
                  },
                  {
                    "name": "objectType",
                    "groupName": "Misc",
                    "title": "Object type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "String",
                        "text": "String"
                      },
                      {
                        "value": "Int32",
                        "text": "Int32"
                      },
                      {
                        "value": "Double",
                        "text": "Double"
                      },
                      {
                        "value": "Boolean",
                        "text": "Boolean"
                      },
                      {
                        "value": "List",
                        "text": "List"
                      }
                    ]
                  },
                  {
                    "name": "elementPath",
                    "groupName": "Misc",
                    "title": "Element path",
                    "type": "string"
                  },
                  {
                    "name": "elementFrame",
                    "groupName": "Misc",
                    "title": "Element frame",
                    "type": "string"
                  },
                  {
                    "name": "x",
                    "groupName": "Misc",
                    "title": "X",
                    "type": "string"
                  },
                  {
                    "name": "y",
                    "groupName": "Misc",
                    "title": "Y",
                    "type": "string"
                  },
                  {
                    "name": "left",
                    "groupName": "Misc",
                    "title": "Left",
                    "type": "number"
                  },
                  {
                    "name": "top",
                    "groupName": "Misc",
                    "title": "Top",
                    "type": "number"
                  },
                  {
                    "name": "width",
                    "groupName": "Misc",
                    "title": "Width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "groupName": "Misc",
                    "title": "Height",
                    "type": "number"
                  },
                  {
                    "name": "elementPathType",
                    "groupName": "Misc",
                    "title": "Element path type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Relative",
                        "text": "Relative"
                      },
                      {
                        "value": "Search",
                        "text": "Search"
                      },
                      {
                        "value": "Position",
                        "text": "Position"
                      }
                    ]
                  },
                  {
                    "name": "searchSelector",
                    "groupName": "Misc",
                    "title": "Search selector",
                    "type": "string"
                  },
                  {
                    "name": "searchText",
                    "groupName": "Misc",
                    "title": "Search text",
                    "type": "string"
                  },
                  {
                    "name": "searchAttribute",
                    "groupName": "Misc",
                    "title": "Search attribute",
                    "type": "string"
                  },
                  {
                    "name": "searchPosition",
                    "groupName": "Misc",
                    "title": "Search position",
                    "type": "string"
                  },
                  {
                    "name": "waitElement",
                    "groupName": "Misc",
                    "title": "Wait element",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitTimeout",
                    "groupName": "Misc",
                    "title": "Wait timeout",
                    "type": "number"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroDownloadFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Download File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "credentialId",
                    "groupName": "Misc",
                    "title": "Credential id",
                    "type": "string"
                  },
                  {
                    "name": "forceDownload",
                    "groupName": "Misc",
                    "title": "Force download",
                    "type": "checkbox"
                  },
                  {
                    "name": "destinationFolder",
                    "groupName": "Misc",
                    "title": "Destination folder",
                    "type": "string"
                  },
                  {
                    "name": "destinationFileMask",
                    "groupName": "Misc",
                    "title": "Destination file mask",
                    "type": "string"
                  },
                  {
                    "name": "existAction",
                    "groupName": "Misc",
                    "title": "Exist action",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Overwrite",
                        "text": "Overwrite"
                      },
                      {
                        "value": "OverwriteIfNewer",
                        "text": "Overwrite if newer"
                      },
                      {
                        "value": "Append",
                        "text": "Append"
                      },
                      {
                        "value": "Skip",
                        "text": "Skip"
                      },
                      {
                        "value": "AutoNumber",
                        "text": "Auto number"
                      },
                      {
                        "value": "SizeDiff",
                        "text": "Overwrite on size diff"
                      },
                      {
                        "value": "AppendIfSmallerOrOverwrite",
                        "text": "Append if smaller or overwrite"
                      },
                      {
                        "value": "AppendIfSmallerOrOverwriteIfNewer",
                        "text": "Append if smaller or overwrite if newer"
                      },
                      {
                        "value": "AppendIfSmallerOrSkip",
                        "text": "Append if smaller or skip"
                      },
                      {
                        "value": "AppendOrSkip",
                        "text": "Append or skip"
                      },
                      {
                        "value": "ResumeOn",
                        "text": "Resume on"
                      }
                    ]
                  },
                  {
                    "name": "sizeDiffType",
                    "groupName": "Misc",
                    "title": "Size diff type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Smaller",
                        "text": "Smaller"
                      },
                      {
                        "value": "Larger",
                        "text": "Larger"
                      },
                      {
                        "value": "Same",
                        "text": "Same"
                      },
                      {
                        "value": "SmallerOrLarger",
                        "text": "Smaller or larger"
                      },
                      {
                        "value": "Different",
                        "text": "Different"
                      }
                    ]
                  },
                  {
                    "name": "originalDownloadPath",
                    "groupName": "Misc",
                    "title": "Original download path",
                    "type": "string"
                  },
                  {
                    "name": "uri",
                    "groupName": "Misc",
                    "title": "Uri",
                    "type": "string"
                  },
                  {
                    "name": "saveToVariable",
                    "groupName": "Misc",
                    "title": "Save to variable",
                    "type": "checkbox"
                  },
                  {
                    "name": "saveToVariableType",
                    "groupName": "Misc",
                    "title": "Save to variable type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  },
                  {
                    "name": "jobVariableKey",
                    "groupName": "Misc",
                    "title": "Job variable key",
                    "type": "string"
                  },
                  {
                    "name": "userVariableKey",
                    "groupName": "Misc",
                    "title": "User variable key",
                    "type": "string"
                  },
                  {
                    "name": "objectType",
                    "groupName": "Misc",
                    "title": "Object type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Empty",
                        "text": "Empty"
                      },
                      {
                        "value": "Object",
                        "text": "Object"
                      },
                      {
                        "value": "DBNull",
                        "text": "DB null"
                      },
                      {
                        "value": "Boolean",
                        "text": "Boolean"
                      },
                      {
                        "value": "Char",
                        "text": "Char"
                      },
                      {
                        "value": "SByte",
                        "text": "S byte"
                      },
                      {
                        "value": "Byte",
                        "text": "Byte"
                      },
                      {
                        "value": "Int16",
                        "text": "Int16"
                      },
                      {
                        "value": "UInt16",
                        "text": "U int16"
                      },
                      {
                        "value": "Int32",
                        "text": "Int32"
                      },
                      {
                        "value": "UInt32",
                        "text": "U int32"
                      },
                      {
                        "value": "Int64",
                        "text": "Int64"
                      },
                      {
                        "value": "UInt64",
                        "text": "U int64"
                      },
                      {
                        "value": "Single",
                        "text": "Single"
                      },
                      {
                        "value": "Double",
                        "text": "Double"
                      },
                      {
                        "value": "Decimal",
                        "text": "Decimal"
                      },
                      {
                        "value": "DateTime",
                        "text": "Date time"
                      },
                      {
                        "value": "String",
                        "text": "String"
                      }
                    ]
                  },
                  {
                    "name": "elementPath",
                    "groupName": "Misc",
                    "title": "Element path",
                    "type": "string"
                  },
                  {
                    "name": "elementFrame",
                    "groupName": "Misc",
                    "title": "Element frame",
                    "type": "string"
                  },
                  {
                    "name": "x",
                    "groupName": "Misc",
                    "title": "X",
                    "type": "string"
                  },
                  {
                    "name": "y",
                    "groupName": "Misc",
                    "title": "Y",
                    "type": "string"
                  },
                  {
                    "name": "left",
                    "groupName": "Misc",
                    "title": "Left",
                    "type": "number"
                  },
                  {
                    "name": "top",
                    "groupName": "Misc",
                    "title": "Top",
                    "type": "number"
                  },
                  {
                    "name": "width",
                    "groupName": "Misc",
                    "title": "Width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "groupName": "Misc",
                    "title": "Height",
                    "type": "number"
                  },
                  {
                    "name": "elementPathType",
                    "groupName": "Misc",
                    "title": "Element path type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Relative",
                        "text": "Relative"
                      },
                      {
                        "value": "Search",
                        "text": "Search"
                      },
                      {
                        "value": "Position",
                        "text": "Position"
                      }
                    ]
                  },
                  {
                    "name": "searchSelector",
                    "groupName": "Misc",
                    "title": "Search selector",
                    "type": "string"
                  },
                  {
                    "name": "searchText",
                    "groupName": "Misc",
                    "title": "Search text",
                    "type": "string"
                  },
                  {
                    "name": "searchAttribute",
                    "groupName": "Misc",
                    "title": "Search attribute",
                    "type": "string"
                  },
                  {
                    "name": "searchPosition",
                    "groupName": "Misc",
                    "title": "Search position",
                    "type": "string"
                  },
                  {
                    "name": "waitElement",
                    "groupName": "Misc",
                    "title": "Wait element",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitTimeout",
                    "groupName": "Misc",
                    "title": "Wait timeout",
                    "type": "number"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroExtractData",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Extract Data"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "saveToVariableType",
                    "groupName": "Misc",
                    "title": "Save to variable type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  },
                  {
                    "name": "jobVariableKey",
                    "groupName": "Misc",
                    "title": "Job variable key",
                    "type": "string"
                  },
                  {
                    "name": "userVariableKey",
                    "groupName": "Misc",
                    "title": "User variable key",
                    "type": "string"
                  },
                  {
                    "name": "objectType",
                    "groupName": "Misc",
                    "title": "Object type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Empty",
                        "text": "Empty"
                      },
                      {
                        "value": "Object",
                        "text": "Object"
                      },
                      {
                        "value": "DBNull",
                        "text": "DB null"
                      },
                      {
                        "value": "Boolean",
                        "text": "Boolean"
                      },
                      {
                        "value": "Char",
                        "text": "Char"
                      },
                      {
                        "value": "SByte",
                        "text": "S byte"
                      },
                      {
                        "value": "Byte",
                        "text": "Byte"
                      },
                      {
                        "value": "Int16",
                        "text": "Int16"
                      },
                      {
                        "value": "UInt16",
                        "text": "U int16"
                      },
                      {
                        "value": "Int32",
                        "text": "Int32"
                      },
                      {
                        "value": "UInt32",
                        "text": "U int32"
                      },
                      {
                        "value": "Int64",
                        "text": "Int64"
                      },
                      {
                        "value": "UInt64",
                        "text": "U int64"
                      },
                      {
                        "value": "Single",
                        "text": "Single"
                      },
                      {
                        "value": "Double",
                        "text": "Double"
                      },
                      {
                        "value": "Decimal",
                        "text": "Decimal"
                      },
                      {
                        "value": "DateTime",
                        "text": "Date time"
                      },
                      {
                        "value": "String",
                        "text": "String"
                      }
                    ]
                  },
                  {
                    "name": "childsList",
                    "groupName": "Misc",
                    "title": "Childs list",
                    "type": "additional"
                  },
                  {
                    "name": "attributesList",
                    "groupName": "Misc",
                    "title": "Attributes list",
                    "type": "keys"
                  },
                  {
                    "name": "selectedItem",
                    "groupName": "Misc",
                    "title": "Selected item",
                    "type": "additional"
                  },
                  {
                    "name": "elementPath",
                    "groupName": "Misc",
                    "title": "Element path",
                    "type": "string"
                  },
                  {
                    "name": "elementFrame",
                    "groupName": "Misc",
                    "title": "Element frame",
                    "type": "string"
                  },
                  {
                    "name": "x",
                    "groupName": "Misc",
                    "title": "X",
                    "type": "string"
                  },
                  {
                    "name": "y",
                    "groupName": "Misc",
                    "title": "Y",
                    "type": "string"
                  },
                  {
                    "name": "left",
                    "groupName": "Misc",
                    "title": "Left",
                    "type": "number"
                  },
                  {
                    "name": "top",
                    "groupName": "Misc",
                    "title": "Top",
                    "type": "number"
                  },
                  {
                    "name": "width",
                    "groupName": "Misc",
                    "title": "Width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "groupName": "Misc",
                    "title": "Height",
                    "type": "number"
                  },
                  {
                    "name": "elementPathType",
                    "groupName": "Misc",
                    "title": "Element path type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Relative",
                        "text": "Relative"
                      },
                      {
                        "value": "Search",
                        "text": "Search"
                      },
                      {
                        "value": "Position",
                        "text": "Position"
                      }
                    ]
                  },
                  {
                    "name": "searchSelector",
                    "groupName": "Misc",
                    "title": "Search selector",
                    "type": "string"
                  },
                  {
                    "name": "searchText",
                    "groupName": "Misc",
                    "title": "Search text",
                    "type": "string"
                  },
                  {
                    "name": "searchAttribute",
                    "groupName": "Misc",
                    "title": "Search attribute",
                    "type": "string"
                  },
                  {
                    "name": "searchPosition",
                    "groupName": "Misc",
                    "title": "Search position",
                    "type": "string"
                  },
                  {
                    "name": "waitElement",
                    "groupName": "Misc",
                    "title": "Wait element",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitTimeout",
                    "groupName": "Misc",
                    "title": "Wait timeout",
                    "type": "number"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroInjectJSScript",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Inject JS Script"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "scriptCode",
                    "groupName": "Misc",
                    "title": "Script code",
                    "type": "string"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroRespondToJSDialog",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Respond to JS Dialog"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "jSDialogType",
                    "groupName": "Misc",
                    "title": "JS dialog type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Prompt",
                        "text": "Prompt"
                      },
                      {
                        "value": "Alert",
                        "text": "Alert"
                      },
                      {
                        "value": "BeforeUnload",
                        "text": "Before unload"
                      },
                      {
                        "value": "Confirm",
                        "text": "Confirm"
                      }
                    ]
                  },
                  {
                    "name": "jSDialogButton",
                    "groupName": "Misc",
                    "title": "JS dialog button",
                    "type": "enum",
                    "values": [
                      {
                        "value": "YesOk",
                        "text": "Yes ok"
                      },
                      {
                        "value": "NoCancel",
                        "text": "No cancel"
                      }
                    ]
                  },
                  {
                    "name": "textValue",
                    "groupName": "Misc",
                    "title": "Text value",
                    "type": "additional"
                  },
                  {
                    "name": "hideValue",
                    "groupName": "Misc",
                    "title": "Hide value",
                    "type": "checkbox"
                  },
                  {
                    "name": "prompt",
                    "groupName": "Misc",
                    "title": "Prompt",
                    "type": "string"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroPopulateField",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Populate Field"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "textValue",
                    "groupName": "Misc",
                    "title": "Text value",
                    "type": "additional"
                  },
                  {
                    "name": "hideValue",
                    "groupName": "Misc",
                    "title": "Hide value",
                    "type": "checkbox"
                  },
                  {
                    "name": "isEnter",
                    "groupName": "Misc",
                    "title": "Is enter",
                    "type": "checkbox"
                  },
                  {
                    "name": "typingSpeed",
                    "groupName": "Misc",
                    "title": "Typing speed",
                    "type": "number"
                  },
                  {
                    "name": "elementPath",
                    "groupName": "Misc",
                    "title": "Element path",
                    "type": "string"
                  },
                  {
                    "name": "elementFrame",
                    "groupName": "Misc",
                    "title": "Element frame",
                    "type": "string"
                  },
                  {
                    "name": "x",
                    "groupName": "Misc",
                    "title": "X",
                    "type": "string"
                  },
                  {
                    "name": "y",
                    "groupName": "Misc",
                    "title": "Y",
                    "type": "string"
                  },
                  {
                    "name": "left",
                    "groupName": "Misc",
                    "title": "Left",
                    "type": "number"
                  },
                  {
                    "name": "top",
                    "groupName": "Misc",
                    "title": "Top",
                    "type": "number"
                  },
                  {
                    "name": "width",
                    "groupName": "Misc",
                    "title": "Width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "groupName": "Misc",
                    "title": "Height",
                    "type": "number"
                  },
                  {
                    "name": "elementPathType",
                    "groupName": "Misc",
                    "title": "Element path type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Relative",
                        "text": "Relative"
                      },
                      {
                        "value": "Search",
                        "text": "Search"
                      },
                      {
                        "value": "Position",
                        "text": "Position"
                      }
                    ]
                  },
                  {
                    "name": "searchSelector",
                    "groupName": "Misc",
                    "title": "Search selector",
                    "type": "string"
                  },
                  {
                    "name": "searchText",
                    "groupName": "Misc",
                    "title": "Search text",
                    "type": "string"
                  },
                  {
                    "name": "searchAttribute",
                    "groupName": "Misc",
                    "title": "Search attribute",
                    "type": "string"
                  },
                  {
                    "name": "searchPosition",
                    "groupName": "Misc",
                    "title": "Search position",
                    "type": "string"
                  },
                  {
                    "name": "waitElement",
                    "groupName": "Misc",
                    "title": "Wait element",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitTimeout",
                    "groupName": "Misc",
                    "title": "Wait timeout",
                    "type": "number"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroPrintPage",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Print Page"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "printerName",
                    "groupName": "Misc",
                    "title": "Printer name",
                    "type": "string"
                  },
                  {
                    "name": "duplex",
                    "groupName": "Misc",
                    "title": "Duplex",
                    "type": "checkbox"
                  },
                  {
                    "name": "numOfCopies",
                    "groupName": "Misc",
                    "title": "Num of copies",
                    "type": "string"
                  },
                  {
                    "name": "orientation",
                    "groupName": "Misc",
                    "title": "Orientation",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Landscape",
                        "text": "Landscape"
                      },
                      {
                        "value": "Portrait",
                        "text": "Portrait"
                      },
                      {
                        "value": "RotateBy_180",
                        "text": "Rotate by_180"
                      },
                      {
                        "value": "Auto",
                        "text": "Auto"
                      },
                      {
                        "value": "None",
                        "text": "None"
                      }
                    ]
                  },
                  {
                    "name": "printRange",
                    "groupName": "Misc",
                    "title": "Print range",
                    "type": "enum",
                    "values": [
                      {
                        "value": "AllPages",
                        "text": "All pages"
                      },
                      {
                        "value": "CurrentPage",
                        "text": "Current page"
                      },
                      {
                        "value": "Selection",
                        "text": "Selection"
                      },
                      {
                        "value": "SomePages",
                        "text": "Some pages"
                      },
                      {
                        "value": "None",
                        "text": "None"
                      }
                    ]
                  },
                  {
                    "name": "pages",
                    "groupName": "Misc",
                    "title": "Pages",
                    "type": "string"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroSavePageSource",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Save Page Source"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "saveToVariableType",
                    "groupName": "Misc",
                    "title": "Save to variable type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "User",
                        "text": "User Variable"
                      },
                      {
                        "value": "Job",
                        "text": "Job Variable"
                      }
                    ]
                  },
                  {
                    "name": "jobVariableKey",
                    "groupName": "Misc",
                    "title": "Job variable key",
                    "type": "string"
                  },
                  {
                    "name": "userVariableKey",
                    "groupName": "Misc",
                    "title": "User variable key",
                    "type": "string"
                  },
                  {
                    "name": "objectType",
                    "groupName": "Misc",
                    "title": "Object type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Empty",
                        "text": "Empty"
                      },
                      {
                        "value": "Object",
                        "text": "Object"
                      },
                      {
                        "value": "DBNull",
                        "text": "DB null"
                      },
                      {
                        "value": "Boolean",
                        "text": "Boolean"
                      },
                      {
                        "value": "Char",
                        "text": "Char"
                      },
                      {
                        "value": "SByte",
                        "text": "S byte"
                      },
                      {
                        "value": "Byte",
                        "text": "Byte"
                      },
                      {
                        "value": "Int16",
                        "text": "Int16"
                      },
                      {
                        "value": "UInt16",
                        "text": "U int16"
                      },
                      {
                        "value": "Int32",
                        "text": "Int32"
                      },
                      {
                        "value": "UInt32",
                        "text": "U int32"
                      },
                      {
                        "value": "Int64",
                        "text": "Int64"
                      },
                      {
                        "value": "UInt64",
                        "text": "U int64"
                      },
                      {
                        "value": "Single",
                        "text": "Single"
                      },
                      {
                        "value": "Double",
                        "text": "Double"
                      },
                      {
                        "value": "Decimal",
                        "text": "Decimal"
                      },
                      {
                        "value": "DateTime",
                        "text": "Date time"
                      },
                      {
                        "value": "String",
                        "text": "String"
                      }
                    ]
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroNavigateToURL",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Navigate to URL"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "uRL",
                    "groupName": "Misc",
                    "title": "URL",
                    "type": "string"
                  },
                  {
                    "name": "tabKey",
                    "groupName": "Misc",
                    "title": "Tab key",
                    "type": "string"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroCreateTab",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Create Tab"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "uRL",
                    "groupName": "Misc",
                    "title": "URL",
                    "type": "string"
                  },
                  {
                    "name": "tabKey",
                    "groupName": "Misc",
                    "title": "Tab key",
                    "type": "string"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroTakeScreenshot",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Take Screenshot"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "credentialId",
                    "groupName": "Misc",
                    "title": "Credential id",
                    "type": "string"
                  },
                  {
                    "name": "destinationFolder",
                    "groupName": "Misc",
                    "title": "Destination folder",
                    "type": "string"
                  },
                  {
                    "name": "destinationFileMask",
                    "groupName": "Misc",
                    "title": "Destination file mask",
                    "type": "string"
                  },
                  {
                    "name": "existAction",
                    "groupName": "Misc",
                    "title": "Exist action",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Overwrite",
                        "text": "Overwrite"
                      },
                      {
                        "value": "OverwriteIfNewer",
                        "text": "Overwrite if newer"
                      },
                      {
                        "value": "Append",
                        "text": "Append"
                      },
                      {
                        "value": "Skip",
                        "text": "Skip"
                      },
                      {
                        "value": "AutoNumber",
                        "text": "Auto number"
                      },
                      {
                        "value": "SizeDiff",
                        "text": "Overwrite on size diff"
                      },
                      {
                        "value": "AppendIfSmallerOrOverwrite",
                        "text": "Append if smaller or overwrite"
                      },
                      {
                        "value": "AppendIfSmallerOrOverwriteIfNewer",
                        "text": "Append if smaller or overwrite if newer"
                      },
                      {
                        "value": "AppendIfSmallerOrSkip",
                        "text": "Append if smaller or skip"
                      },
                      {
                        "value": "AppendOrSkip",
                        "text": "Append or skip"
                      },
                      {
                        "value": "ResumeOn",
                        "text": "Resume on"
                      }
                    ]
                  },
                  {
                    "name": "sizeDiffType",
                    "groupName": "Misc",
                    "title": "Size diff type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Smaller",
                        "text": "Smaller"
                      },
                      {
                        "value": "Larger",
                        "text": "Larger"
                      },
                      {
                        "value": "Same",
                        "text": "Same"
                      },
                      {
                        "value": "SmallerOrLarger",
                        "text": "Smaller or larger"
                      },
                      {
                        "value": "Different",
                        "text": "Different"
                      }
                    ]
                  },
                  {
                    "name": "screenshotType",
                    "groupName": "Misc",
                    "title": "Screenshot type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Window",
                        "text": "Window"
                      },
                      {
                        "value": "Page",
                        "text": "Page"
                      }
                    ]
                  },
                  {
                    "name": "screenshotSizeType",
                    "groupName": "Misc",
                    "title": "Screenshot size type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Full",
                        "text": "Full"
                      },
                      {
                        "value": "Part",
                        "text": "Part"
                      }
                    ]
                  },
                  {
                    "name": "rectangle",
                    "groupName": "Misc",
                    "title": "Rectangle",
                    "type": "additional"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroUploadFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Upload File"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "fileFilter",
                    "groupName": "Misc",
                    "title": "File filter",
                    "type": "additional"
                  },
                  {
                    "name": "elementPath",
                    "groupName": "Misc",
                    "title": "Element path",
                    "type": "string"
                  },
                  {
                    "name": "elementFrame",
                    "groupName": "Misc",
                    "title": "Element frame",
                    "type": "string"
                  },
                  {
                    "name": "x",
                    "groupName": "Misc",
                    "title": "X",
                    "type": "string"
                  },
                  {
                    "name": "y",
                    "groupName": "Misc",
                    "title": "Y",
                    "type": "string"
                  },
                  {
                    "name": "left",
                    "groupName": "Misc",
                    "title": "Left",
                    "type": "number"
                  },
                  {
                    "name": "top",
                    "groupName": "Misc",
                    "title": "Top",
                    "type": "number"
                  },
                  {
                    "name": "width",
                    "groupName": "Misc",
                    "title": "Width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "groupName": "Misc",
                    "title": "Height",
                    "type": "number"
                  },
                  {
                    "name": "elementPathType",
                    "groupName": "Misc",
                    "title": "Element path type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Relative",
                        "text": "Relative"
                      },
                      {
                        "value": "Search",
                        "text": "Search"
                      },
                      {
                        "value": "Position",
                        "text": "Position"
                      }
                    ]
                  },
                  {
                    "name": "searchSelector",
                    "groupName": "Misc",
                    "title": "Search selector",
                    "type": "string"
                  },
                  {
                    "name": "searchText",
                    "groupName": "Misc",
                    "title": "Search text",
                    "type": "string"
                  },
                  {
                    "name": "searchAttribute",
                    "groupName": "Misc",
                    "title": "Search attribute",
                    "type": "string"
                  },
                  {
                    "name": "searchPosition",
                    "groupName": "Misc",
                    "title": "Search position",
                    "type": "string"
                  },
                  {
                    "name": "waitElement",
                    "groupName": "Misc",
                    "title": "Wait element",
                    "type": "checkbox"
                  },
                  {
                    "name": "waitTimeout",
                    "groupName": "Misc",
                    "title": "Wait timeout",
                    "type": "number"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroSetProxy",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Proxy"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "proxy",
                    "groupName": "Misc",
                    "title": "Proxy",
                    "type": "additional"
                  },
                  {
                    "name": "reloadPageAfterChange",
                    "groupName": "Misc",
                    "title": "Reload page after change",
                    "type": "checkbox"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebMacroExtractTable",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Extract table"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "extractWizardModels",
                    "groupName": "Misc",
                    "title": "Extract wizard models",
                    "type": "additional"
                  },
                  {
                    "name": "nextPageElement",
                    "groupName": "Misc",
                    "title": "Next page element",
                    "type": "additional"
                  },
                  {
                    "name": "outputSettings",
                    "groupName": "Misc",
                    "title": "Output settings",
                    "type": "additional"
                  },
                  {
                    "name": "maxPage",
                    "groupName": "Misc",
                    "title": "Max page",
                    "type": "number"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebTriggerElementAttributeChanged",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Checking the attribute for change"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "elementPath",
                    "groupName": "Misc",
                    "title": "Element path",
                    "type": "string"
                  },
                  {
                    "name": "elementFrame",
                    "groupName": "Misc",
                    "title": "Element frame",
                    "type": "string"
                  },
                  {
                    "name": "attributeName",
                    "groupName": "Misc",
                    "title": "Attribute name",
                    "type": "string"
                  },
                  {
                    "name": "refreshPage",
                    "groupName": "Misc",
                    "title": "Refresh page",
                    "type": "checkbox"
                  },
                  {
                    "name": "stepType",
                    "groupName": "Misc",
                    "title": "Step type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Navigate",
                        "text": "Navigate"
                      },
                      {
                        "value": "Click",
                        "text": "Click"
                      },
                      {
                        "value": "Screenshot",
                        "text": "Screenshot"
                      },
                      {
                        "value": "Print",
                        "text": "Print"
                      },
                      {
                        "value": "Wait",
                        "text": "Wait"
                      },
                      {
                        "value": "Download",
                        "text": "Download"
                      },
                      {
                        "value": "Upload",
                        "text": "Upload"
                      },
                      {
                        "value": "Authenticate",
                        "text": "Authenticate"
                      },
                      {
                        "value": "PopulateText",
                        "text": "Populate text"
                      },
                      {
                        "value": "LaunchNewInstance",
                        "text": "Launch new instance"
                      },
                      {
                        "value": "CloseInstance",
                        "text": "Close instance"
                      },
                      {
                        "value": "Copy",
                        "text": "Copy"
                      },
                      {
                        "value": "Cut",
                        "text": "Cut"
                      },
                      {
                        "value": "CloseTab",
                        "text": "Close tab"
                      },
                      {
                        "value": "ChangeTab",
                        "text": "Change tab"
                      },
                      {
                        "value": "PageForward",
                        "text": "Page forward"
                      },
                      {
                        "value": "PageReload",
                        "text": "Page reload"
                      },
                      {
                        "value": "PageBack",
                        "text": "Page back"
                      },
                      {
                        "value": "InjectJSScript",
                        "text": "Inject JS script"
                      },
                      {
                        "value": "CreateTab",
                        "text": "Create tab"
                      },
                      {
                        "value": "SetDropDownListValue",
                        "text": "Set drop down list value"
                      },
                      {
                        "value": "CopyLink",
                        "text": "Copy link"
                      },
                      {
                        "value": "CreateIncognitoTab",
                        "text": "Create incognito tab"
                      },
                      {
                        "value": "ChangeProxy",
                        "text": "Change proxy"
                      },
                      {
                        "value": "ExtractData",
                        "text": "Extract data"
                      },
                      {
                        "value": "JsDialog",
                        "text": "Js dialog"
                      },
                      {
                        "value": "SaveSource",
                        "text": "Save source"
                      },
                      {
                        "value": "SelectRadioButton",
                        "text": "Select radio button"
                      },
                      {
                        "value": "EmulatedEnter",
                        "text": "Emulated enter"
                      },
                      {
                        "value": "SaveAsPDF",
                        "text": "Save as PDF"
                      },
                      {
                        "value": "SetCheckboxState",
                        "text": "Set checkbox state"
                      },
                      {
                        "value": "ExtractWizard",
                        "text": "Extract wizard"
                      },
                      {
                        "value": "ElementAttributeChanged",
                        "text": "Element attribute changed"
                      },
                      {
                        "value": "Delay",
                        "text": "Delay"
                      }
                    ]
                  },
                  {
                    "name": "instanceName",
                    "groupName": "Misc",
                    "title": "Instance name",
                    "type": "string"
                  },
                  {
                    "name": "elementName",
                    "groupName": "Misc",
                    "title": "Element name",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "groupName": "Misc",
                    "title": "Description",
                    "type": "string"
                  },
                  {
                    "name": "waitBefore",
                    "groupName": "Misc",
                    "title": "Wait before",
                    "type": "string"
                  },
                  {
                    "name": "waitAfter",
                    "groupName": "Misc",
                    "title": "Wait after",
                    "type": "string"
                  }
                ]
              },
              {
                "type": "WebBrowserNewTab",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "New Tab"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserPopulateField",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Populate Field"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserClickElement",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Click Element"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserCheckElement",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Check Element"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserCloseTab",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Close Tab"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserChangeTab",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Change Tab"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserExtractData",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Extract data"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserDownloadFile",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Download file"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserExtractTable",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Extract Table"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserPrintPage",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Print Page"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserNavigateToURL",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Navigate to URL"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserSelectElement",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Select Element"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserFocusElement",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Focus Element"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserTakeScreenshot",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Take screenshot"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserSetProxy",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Set Proxy"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserSavePageSource",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Save Page Source"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserWaitElement",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Wait Element"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserElementExists",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Element Exists"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserWaitAttributeChange",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Wait Attribute Change"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserGoBack",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Go Back"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserGoForward",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Go Forward"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserReloadPage",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Reload Page"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserSelectText",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Select Text"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "settings",
                    "groupName": "Misc",
                    "title": "Settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserCopy",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Copy"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserCut",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Cut"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "WebBrowserPaste",
                "properties": [
                  {
                    "name": "isActivityDisabled",
                    "groupName": "Activity",
                    "title": "Is activity disabled",
                    "type": "checkbox"
                  },
                  {
                    "name": "displayName",
                    "groupName": "Activity",
                    "title": "Display name",
                    "type": "string",
                    "default": "Paste"
                  },
                  {
                    "name": "errorSettings",
                    "groupName": "Error handling",
                    "title": "Error settings",
                    "type": "additional"
                  },
                  {
                    "name": "webBrowserType",
                    "groupName": "Misc",
                    "title": "Web browser type",
                    "type": "enum",
                    "values": [
                      {
                        "value": "Chrome",
                        "text": "Chrome"
                      },
                      {
                        "value": "Opera",
                        "text": "Opera"
                      },
                      {
                        "value": "Edge",
                        "text": "Edge"
                      },
                      {
                        "value": "Firefox",
                        "text": "Firefox"
                      },
                      {
                        "value": "VCBrowser",
                        "text": "VC browser"
                      }
                    ]
                  }
                ]
              }
            ]
        })
    }
}

export default PropertiesService