declare module 'merge-options' {
  function mergeOptions<T>(...objects: Partial<T>[]): T;
  export = mergeOptions;
}