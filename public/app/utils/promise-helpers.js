
export const handleStatus = (res) => {
    return res.ok ? res.json() : Promise.reject(res.statusText);
};

export const log = (value) => {
    console.log(value);
    return value
};

export const timeoutPromise = (ms, promise) => {
    const timeout = new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(`Limite de tempo excedido (limite: ${ms}ms)`)
        }, ms)
    });
    return Promise.race([timeout, promise]);
};

export const delay = (ms) => (data) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(data);
        }, ms);
    });
};

export const retry = (retries, ms, fn) => {
    return fn().catch((err) => {
        return delay(ms)().then(() => (retries > 1
        ? retry(--retries, ms, fn)
        : Promise.reject(err)));
    });
};
