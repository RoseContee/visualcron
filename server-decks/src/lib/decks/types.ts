interface IMenuItem {
    title: string,
    type: string
}
interface IMenuGroup {
    icon?: string,
    title: string,
    items: Array<IMenuGroup | IMenuItem>
}
type IMainMenu = Array<IMenuGroup>

export {
    type IMenuItem, type IMenuGroup,
    type IMainMenu
}