import { ControlboxMenu } from './control'

export type SelectOption = {text: string, value: string} | string
export type ControlboxMenuType = typeof ControlboxMenu
export type ControlMenuGroup = {
    [any: string]: ControlMenuItem
}
export type ControlMenuItem = {
    icon: string,
    title: string,
    tooltip: string
}