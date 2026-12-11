import type { GraphNodeColors } from '../types';

/** Color groups of the built-in node palette. */
export type NodeColorGroup =
  | 'disease'
  | 'drugChemical'
  | 'biologicalProcess'
  | 'geneProtein'
  | 'phenotype'
  | 'other';

/** Resting and hover backgrounds for each color group. */
export const NODE_COLOR_PALETTE: Record<NodeColorGroup, Required<GraphNodeColors>> = {
  disease: { background: '#F08CB9', hoverBackground: '#D17CA3' },
  drugChemical: { background: '#EECC74', hoverBackground: '#CFB268' },
  biologicalProcess: { background: '#94E0AF', hoverBackground: '#83C39A' },
  geneProtein: { background: '#8CC8F0', hoverBackground: '#7CAFD1' },
  phenotype: { background: '#DE82E8', hoverBackground: '#C273CB' },
  other: { background: '#C1C0D1', hoverBackground: '#A9A8B7' },
};

/**
 * Color group for each **simplified primary type** (for example `"Drug"`, not
 * `"biolink:Drug"`). Types not listed here belong to the `other` group.
 */
export const NODE_TYPE_COLOR_GROUPS: Record<string, NodeColorGroup> = {
  Disease: 'disease',
  DiseaseOrPhenotypicFeature: 'disease',
  Drug: 'drugChemical',
  ChemicalEntity: 'drugChemical',
  SmallMolecule: 'drugChemical',
  MolecularMixture: 'drugChemical',
  ChemicalMixture: 'drugChemical',
  Gene: 'geneProtein',
  Protein: 'geneProtein',
  Polypeptide: 'geneProtein',
  PhenotypicFeature: 'phenotype',
  Pathway: 'biologicalProcess',
  BiologicalProcess: 'biologicalProcess',
  PhysiologicalProcess: 'biologicalProcess',
  PathologicalProcess: 'biologicalProcess',
};

/**
 * Built-in palette lookup, usable directly as `getNodeColor`. Every type gets
 * a color: types outside {@link NODE_TYPE_COLOR_GROUPS} take the `other` group.
 */
export function getNodeTypeColor(type: string): GraphNodeColors {
  // Own-property check so inherited keys such as "toString" stay in `other`.
  const group = Object.prototype.hasOwnProperty.call(NODE_TYPE_COLOR_GROUPS, type)
    ? NODE_TYPE_COLOR_GROUPS[type]
    : 'other';
  return NODE_COLOR_PALETTE[group];
}
