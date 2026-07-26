# `@lucid-softworks/object-map-values`

Transform every own enumerable value while preserving keys.

```ts
import { mapValues } from "@lucid-softworks/object-map-values";

mapValues({ width: 2, height: 3 }, (value) => value * 10);
// { width: 20, height: 30 }
```

The callback receives the value, key, and original object. Enumerable symbol
keys are supported; inherited and non-enumerable properties are ignored.
