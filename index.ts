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

type findArr = string[] | Array<Record<string, any>> | number[]

type findArrType<T> = T extends (infer U)[] ? U : never

function findKeyCallBack<T extends findArr>(
    arr: T,
    key: findArrType<findArr> | string,
    callback?: any,
    errorBack: () => void = () => { }
): { value: any, index: number | null } {
    let item: { value: findArrType<findArr>, index: null | number } = {
        value: '',
        index: null as number | null,
    }
    const arrIsObject = getType(arr[0]) === 'object'
    const keyValue = arrIsObject ? Object.entries(key as Record<string, any>) : key
    
    for (let i = 0; i < arr.length; i++) {
        if (arrIsObject && Array.isArray(keyValue)) {
            const [k, v] = keyValue[0];
            if ((arr[i] as Record<string, any>)[k] === v) {
                item.value = arr[i];
                item.index = i;
                break;
            }
        } else {
            if (arr[i] === key) {
                item.value = arr[i];
                item.index = i;
                break;
            }
        }

    }

    if (!Object.is(item.index, null)) {
        callback?.(item.value, item.index as number, arr);
    } else errorBack?.();

    return item;
}

let testarr = [{ key: 'a' }, { key: 'b' }, { key: 'c' }, { key: 'd' }, { key: 'e' }, { key: 'f' }, { key: 'g' }, { key: 'h' }, { key: 'i' }, { key: 'j' }];
let k = {
    // key : 'k' --- 需要找什么k k === 什么值 ---
    key: 'i'
};

const c = (...rest: any[]) => {
    console.log('rest', rest);
}

const e = () => {
    console.log('errorBack');
}

findKeyCallBack(testarr, k, c, e);

export default {
    jsonParse,
    jsonStringify,
    getType,
    isType,
    findKeyCallBack
}