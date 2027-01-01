/** Which release this is: the middle number of plugin.json's version. The server runs this same file. */
export const BUILD = 117
/** The last release everyone can install: the one the server announces. While a newer one is tried on `prueba`, it stays behind. */
export const RELEASED = 115
/** The oldest release the server still plays with. Raise it only when older ones would get the rules wrong. */
export const OLDEST = 0
