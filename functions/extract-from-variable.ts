import { firstMatch } from "./regex-match";



export function extractfromVarialble(stepName:string){
    const parameter = firstMatch(/'.*?'/gi, stepName);
    if(parameter === null){
        throw new Error("Can not extract name from the parameter =>" + stepName)
    }
    return parameter

}