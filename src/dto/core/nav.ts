export type NavItem<ID> = {
    label: string,
    parent?: ID
};

export type Nav<
    ID extends string,
    T extends Record<ID, NavItem<keyof T>>
> = {
    nav: T,
    t: <TID extends keyof T>(id: TID) => TID
};

export function makeNav<
    ID extends string,
    T extends Record<ID, NavItem<keyof T>>
>(nav: T): Nav<ID, T> {
    return {
        nav: nav,
        t: <ID extends keyof T>(id: ID): ID => id
    };
}
