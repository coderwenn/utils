type jsType = 'string' | 'number' | 'boolean' | 'object' | 'function' | 'undefined' | 'symbol' | 'bigint';


const getType = (value: any): jsType => {
    return Object.prototype.toString.call(value).slice(8, -1).toLowerCase() as jsType;
}

const isType = (value: any, type: jsType): boolean => {
    return getType(value) === type;
}



const jsonParse = <T = Record<string, any>>(
    str: string,
    defaultValue: T = {} as T
): T => {

    if (typeof str !== 'string') {
        return defaultValue;
    }

    try {
        return JSON.parse(str) as T;
    } catch (e) {
        return defaultValue;
    }

}

const jsonStringify = <T = Record<string, any>>(
    obj: T
): string => {

    try {
        return JSON.stringify(obj);
    } catch (e) {
        return '';
    }

}


// JSON.parse
JSON.stringify


export default {
    jsonParse,
    jsonStringify,
    getType,
    isType
}