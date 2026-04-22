import { JumpLinksProps } from 'components/authorable/JumpLinks/JumpLinks';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: JumpLinksProps = {
  rendering: { componentName: 'JumpLinks' },
  params: {
    alignment: 'Left',
    openMultipleAccordionAtSameTime: '1',
    expandedFirstAccordionOnPageLoad: '1',
    GridParameters: 'col-12',
    FieldNames: 'Default',
    DynamicPlaceholderId: '1',
  },
  fields: {
    jumpLinks: [
      {
        id: 'd9dce978-4f2c-4fe3-bdc0-68af7d1ec957',
        url: '/Data/Jump-Links/Jump-Links-List/Jump-Link-1',
        name: 'Jump Link 1',
        displayName: 'Jump Link 1',
        fields: {
          jumpLinkAnchor: {
            value: {
              href: '#Component-1',
              text: 'Component-1',
              linktype: 'anchor',
              url: 'Component-1',
              anchor: 'Component-1',
              title: '',
              class: '',
            },
          },
        },
      },
      {
        id: '730ee53f-0a54-410d-85ac-417b2c66457e',
        url: '/Data/Jump-Links/Jump-Links-List/Jump-Link-2',
        name: 'Jump Link 2',
        displayName: 'Jump Link 2',
        fields: {
          jumpLinkAnchor: {
            value: {
              href: '#Component-2',
              text: 'Component-2',
              linktype: 'anchor',
              url: 'Component-2',
              anchor: 'Component-2',
              title: '',
              class: '',
            },
          },
        },
      },
      {
        id: 'd53be3f1-0bff-4344-a06a-117dc7308e02',
        url: '/Data/Jump-Links/Jump-Links-List/Jump-Link-3',
        name: 'Jump Link 3',
        displayName: 'Jump Link 3',
        fields: {
          jumpLinkAnchor: {
            value: {
              href: '#Component-3',
              text: 'Component-3',
              linktype: 'anchor',
              url: 'Component-3',
              anchor: 'Component-3',
              title: 'Component-3',
              class: '',
            },
          },
        },
      },
    ],
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
