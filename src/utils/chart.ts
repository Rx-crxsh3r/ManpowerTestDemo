import type { CountDatum } from "./workforce";

export const totalOf = (data: CountDatum[]) => data.reduce((sum, d) => sum + d.value, 0);

/** Other categories fade while one is selected. */
export const isFaded = (name: string, selected: string) => selected !== "All" && selected !== name;
