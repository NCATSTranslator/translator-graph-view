import { describe, it, expect } from 'vitest';
import { getNodeTypeColor, NODE_COLOR_PALETTE } from './nodeColors';

describe('getNodeTypeColor', () => {
  it.each([
    ['Disease', 'disease'],
    ['DiseaseOrPhenotypicFeature', 'disease'],
    ['Drug', 'drugChemical'],
    ['ChemicalEntity', 'drugChemical'],
    ['SmallMolecule', 'drugChemical'],
    ['MolecularMixture', 'drugChemical'],
    ['ChemicalMixture', 'drugChemical'],
    ['Gene', 'geneProtein'],
    ['Protein', 'geneProtein'],
    ['Polypeptide', 'geneProtein'],
    ['PhenotypicFeature', 'phenotype'],
    ['Pathway', 'biologicalProcess'],
    ['BiologicalProcess', 'biologicalProcess'],
    ['PhysiologicalProcess', 'biologicalProcess'],
    ['PathologicalProcess', 'biologicalProcess'],
  ] as const)('maps %s to the %s group', (type, group) => {
    expect(getNodeTypeColor(type)).toBe(NODE_COLOR_PALETTE[group]);
  });

  it.each(['AnatomicalEntity', 'NamedThing', 'Unknown', 'toString'])(
    'falls back to the other group for %s',
    (type) => {
      expect(getNodeTypeColor(type)).toBe(NODE_COLOR_PALETTE.other);
    },
  );

  it('uses the design hex values', () => {
    expect(getNodeTypeColor('Disease')).toEqual({
      background: '#F08CB9',
      hoverBackground: '#D17CA3',
    });
    expect(getNodeTypeColor('NamedThing')).toEqual({
      background: '#C1C0D1',
      hoverBackground: '#A9A8B7',
    });
  });
});
