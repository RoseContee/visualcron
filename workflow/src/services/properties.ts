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

    static propertyGroup(categorized: boolean, keyword: string) {
        const propertyGroup = {} as IPropertyGroup,
            action = ActionService.selectedAction()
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
}

export default PropertiesService