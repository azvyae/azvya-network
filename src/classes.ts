/** Extra class names a site adds to each part (handy for utility CSS). The stable azn-* classes stay. */
export interface NetworkClasses {
    root?: string;
    home?: string;
    group?: string;
    title?: string;
    list?: string;
    item?: string;
    link?: string;
    note?: string;
}

/** The stable class name plus the site's extra one. */
export function cx(base: string, extra?: string): string {
    return extra ? `${base} ${extra}` : base;
}
