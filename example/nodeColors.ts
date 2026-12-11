import { getNodeTypeColor } from '../src';

/**
 * The demo colors nodes with the library's built-in palette. It is keyed by
 * the **simplified primary type** the renderer receives (for example `"Drug"`,
 * not `"biolink:Drug"`), and types outside the palette take its "other" color.
 *
 * Re-exported at module scope so the renderer identity stays stable across
 * renders.
 */
export const getExampleNodeColor = getNodeTypeColor;
