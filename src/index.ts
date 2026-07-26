export type ValueMapper<TObject extends object, TOutput> = (
  value: TObject[keyof TObject],
  key: keyof TObject,
  object: TObject,
) => TOutput;

/**
 * Transforms each own enumerable value while preserving its key.
 */
export function mapValues<TObject extends object, TOutput>(
  object: TObject,
  transform: ValueMapper<TObject, TOutput>,
): { [TKey in keyof TObject]: TOutput } {
  const entries = Reflect.ownKeys(object)
    .filter((key) => Object.prototype.propertyIsEnumerable.call(object, key))
    .map((key) => [
      key,
      transform(object[key as keyof TObject], key as keyof TObject, object),
    ]);

  return Object.fromEntries(entries) as {
    [TKey in keyof TObject]: TOutput;
  };
}
