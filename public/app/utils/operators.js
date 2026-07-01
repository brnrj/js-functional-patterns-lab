export const partialize = (fn, ...params) => {
    return fn.bind(null, ...params);
}

export const compose = (...fns) => {
    return (value) => fns.reduceRight((previousValue, fn) => fn(previousValue), value);
}

export const pipe = (...fns) => {
    return (value) => fns.reduce((previousValue, fn) => fn(previousValue), value);
}

export const takeUntil = (times, fn) => {
    return () => {
        if (times-- > 0) fn();
    }
};

export const debounceTime = (ms, fn) => {
    let timeout = 0;
    return () => {
        clearTimeout(timeout);
        timeout = setTimeout(fn, ms);
    }
};