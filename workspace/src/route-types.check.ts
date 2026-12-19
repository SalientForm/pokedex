/**
 * A compile-time guard, imported by nothing: the typecheck fails when the registered route tree loses its types, which
 * an area's routes written as an inline arrow in router.tsx would do. Readme and About are in every workspace.
 */
import { getRouteApi } from '@tanstack/react-router';

export const readmeRoute = getRouteApi('/readme/$');
export const aboutAreaRoute = getRouteApi('/about/areas/$slug');
// @ts-expect-error not a route: this line stops compiling only if the tree's ids widen to string
export const notARoute = getRouteApi('/readme/nowhere/$slug');
