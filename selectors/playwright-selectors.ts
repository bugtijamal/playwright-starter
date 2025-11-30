
export const  LoginSelectors = {
    username: '[data-id="username"]',
    password: '[data-id="password"]',
    loginButton: '[data-id="login"]',
}

export const optionClass = '.option'
export const selectID = "#select"

export const getElementById = (id:string) => '#'+id
export const getElementByClassName = (className:string) => '.'+className
export const getElementByTagName = (tagName:string) => tagName
export const getElementByText = (text:string) => text

