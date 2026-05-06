const escapeStr = "`\\\/\"'";

const arr = [4, undefined, '2'];

const obj = {
    str: "Daniel",
    num: 7,
    bool: true,
    undef: undefined,
};

const nested = {
    arr: [4, undefined, '2'],
    obj: {
        str: "Hello World",
        num: 7,
        bool: true,
    }
};

Object.freeze(arr);
Object.freeze(obj);

Object.freeze(nested);
Object.freeze(nested.obj);
Object.freeze(nested.arr);