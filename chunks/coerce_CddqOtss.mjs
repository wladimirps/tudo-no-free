globalThis.process ??= {};
globalThis.process.env ??= {};
import { B as _coercedNumber, n as ZodBoolean, s as ZodNumber, z as _coercedBoolean } from "./schemas_DgbRFmg0.mjs";
// node_modules/zod/v4/classic/coerce.js
function number(params) {
	return _coercedNumber(ZodNumber, params);
}
function boolean(params) {
	return _coercedBoolean(ZodBoolean, params);
}
export { number as n, boolean as t };
