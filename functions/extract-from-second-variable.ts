import { secondMatch } from "./regex-match";


export function extractfromSecondVarialble(stepName:string){
    const parameter = secondMatch(/'.*?'/gi, stepName);
    if(parameter === null){
        throw new Error("Can not extract name from the parameter =>" + stepName)
    }
    return parameter

}