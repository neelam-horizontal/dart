import { AccordionListProps } from 'components/authorable/Accordion/Accordion';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: AccordionListProps = {
  rendering: { componentName: 'Accordion' },
  params: {
    alignment: 'Left',
    openMultipleAccordionAtSameTime: '1',
    expandedFirstAccordionOnPageLoad: '1',
    GridParameters: 'col-12',
    FieldNames: 'Default',
    DynamicPlaceholderId: '1',
  },
  fields: {
    accordions: [
      {
        id: '3283712f-0f4e-4a66-b469-f8d6154a1e20',
        url: '/Data/Accordion/Home-Page-Accordion/Accordion-1',
        name: 'Accordion 1',
        displayName: 'Accordion 1',
        fields: {
          usePlaceholder: {
            value: false,
          },
          image: {
            value: {},
          },
          topDescription: {
            value:
              '<p><strong>Doloribus sunt velit consequatur et architecto beatae.</strong></p>\n<p>Sapiente vel dolorum illum. Repudiandae adipisci perspiciatis perferendis aliquam est. Porro velit exercitationem minima delectus porro rerum sit incidunt. Possimus dolorum sed qui id dolorem unde ratione quasi et.<br />\n&nbsp;<br />\nDoloribus aliquam non eum voluptatem possimus quidem voluptas provident. Necessitatibus ut animi inventore nihil. Blanditiis quidem saepe sapiente aut unde modi reiciendis est magnam. Sint ut sequi labore.<br />\n&nbsp;<br />\nAtque aut deleniti non quia consequatur ipsa voluptas. Cum qui aspernatur. Est architecto corporis veniam voluptatem. Alias tempore velit quaerat est possimus laudantium dignissimos itaque. Temporibus consectetur dolor voluptatum dignissimos mollitia neque laudantium aliquam consequatur.</p>\n<div><strong><br />\n</strong></div>',
          },
          video: {
            value: '',
          },
          accordionLabel: {
            value: 'Accordion 1',
          },
          bottomDescription: {
            value:
              '<p><strong>Doloribus sunt velit consequatur et architecto beatae.</strong></p>\n<p>Sapiente vel dolorum illum. Repudiandae adipisci perspiciatis perferendis aliquam est. Porro velit exercitationem minima delectus porro rerum sit incidunt. Possimus dolorum sed qui id dolorem unde ratione quasi et.<br />\n&nbsp;<br />\nDoloribus aliquam non eum voluptatem possimus quidem voluptas provident. Necessitatibus ut animi inventore nihil. Blanditiis quidem saepe sapiente aut unde modi reiciendis est magnam. Sint ut sequi labore.<br />\n&nbsp;<br />\nAtque aut deleniti non quia consequatur ipsa voluptas. Cum qui aspernatur. Est architecto corporis veniam voluptatem. Alias tempore velit quaerat est possimus laudantium dignissimos itaque. Temporibus consectetur dolor voluptatum dignissimos mollitia neque laudantium aliquam consequatur.</p>\n<p>&nbsp;</p>\n<p>Accusantium exercitationem iste aperiam ut harum ea reiciendis enim repellendus.<br />\nMinus error ipsam neque autem sunt facere.<br />\nReprehenderit totam iusto aut dolores perspiciatis quaerat dignissimos.<br />\nConsectetur quos tempora architecto alias sit animi vero harum vel.</p>',
          },
        },
      },
      {
        id: '8ebc358c-ebdb-4772-aa08-66ac4bb0057a',
        url: '/Data/Accordion/Home-Page-Accordion/Accordion-2',
        name: 'Accordion 2',
        displayName: 'Accordion 2',
        fields: {
          image: {
            value: {},
          },
          topDescription: {
            value:
              '<p><strong>Doloribus sunt velit consequatur et architecto beatae.</strong></p>\n<p>Sapiente vel dolorum illum. Repudiandae adipisci perspiciatis perferendis aliquam est. Porro velit exercitationem minima delectus porro rerum sit incidunt. Possimus dolorum sed qui id dolorem unde ratione quasi et.<br />\n&nbsp;<br />\nDoloribus aliquam non eum voluptatem possimus quidem voluptas provident. Necessitatibus ut animi inventore nihil. Blanditiis quidem saepe sapiente aut unde modi reiciendis est magnam. Sint ut sequi labore.<br />\n&nbsp;<br />\nAtque aut deleniti non quia consequatur ipsa voluptas. Cum qui aspernatur. Est architecto corporis veniam voluptatem. Alias tempore velit quaerat est possimus laudantium dignissimos itaque. Temporibus consectetur dolor voluptatum dignissimos mollitia neque laudantium aliquam consequatur.</p>\n<div>&nbsp;</div>',
          },
          video: {
            value: '',
          },
          accordionLabel: {
            value: 'Accordion 2',
          },
          bottomDescription: {
            value:
              '<p><strong>Doloribus sunt velit consequatur et architecto beatae.</strong></p>\n<p>Sapiente vel dolorum illum. Repudiandae adipisci perspiciatis perferendis aliquam est. Porro velit exercitationem minima delectus porro rerum sit incidunt. Possimus dolorum sed qui id dolorem unde ratione quasi et.<br />\n&nbsp;<br />\nDoloribus aliquam non eum voluptatem possimus quidem voluptas provident. Necessitatibus ut animi inventore nihil. Blanditiis quidem saepe sapiente aut unde modi reiciendis est magnam. Sint ut sequi labore.<br />\n&nbsp;<br />\nAtque aut deleniti non quia consequatur ipsa voluptas. Cum qui aspernatur. Est architecto corporis veniam voluptatem. Alias tempore velit quaerat est possimus laudantium dignissimos itaque. Temporibus consectetur dolor voluptatum dignissimos mollitia neque laudantium aliquam consequatur.</p>\n<div>&nbsp;</div>',
          },
        },
      },
      {
        id: 'f014887d-07db-4099-93cd-a49bf2004aa6',
        url: '/Data/Accordion/Home-Page-Accordion/Accordion-3',
        name: 'Accordion 3',
        displayName: 'Accordion 3',
        fields: {
          image: {
            value: {},
          },
          topDescription: {
            value:
              '<p><strong>Doloribus sunt velit consequatur et architecto beatae.</strong></p>\n<p>Sapiente vel dolorum illum. Repudiandae adipisci perspiciatis perferendis aliquam est. Porro velit exercitationem minima delectus porro rerum sit incidunt. Possimus dolorum sed qui id dolorem unde ratione quasi et.<br />\n&nbsp;<br />\nDoloribus aliquam non eum voluptatem possimus quidem voluptas provident. Necessitatibus ut animi inventore nihil. Blanditiis quidem saepe sapiente aut unde modi reiciendis est magnam. Sint ut sequi labore.<br />\n&nbsp;<br />\nAtque aut deleniti non quia consequatur ipsa voluptas. Cum qui aspernatur. Est architecto corporis veniam voluptatem. Alias tempore velit quaerat est possimus laudantium dignissimos itaque. Temporibus consectetur dolor voluptatum dignissimos mollitia neque laudantium aliquam consequatur.</p>\n<div>&nbsp;</div>',
          },
          video: {
            value: '',
          },
          accordionLabel: {
            value: 'Accordion 3',
          },
          bottomDescription: {
            value:
              '<p><strong>Doloribus sunt velit consequatur et architecto beatae.</strong></p>\n<p>Sapiente vel dolorum illum. Repudiandae adipisci perspiciatis perferendis aliquam est. Porro velit exercitationem minima delectus porro rerum sit incidunt. Possimus dolorum sed qui id dolorem unde ratione quasi et.<br />\n&nbsp;<br />\nDoloribus aliquam non eum voluptatem possimus quidem voluptas provident. Necessitatibus ut animi inventore nihil. Blanditiis quidem saepe sapiente aut unde modi reiciendis est magnam. Sint ut sequi labore.<br />\n&nbsp;<br />\nAtque aut deleniti non quia consequatur ipsa voluptas. Cum qui aspernatur. Est architecto corporis veniam voluptatem. Alias tempore velit quaerat est possimus laudantium dignissimos itaque. Temporibus consectetur dolor voluptatum dignissimos mollitia neque laudantium aliquam consequatur.</p>\n<div>&nbsp;</div>',
          },
        },
      },
      {
        id: '65e29c12-1d52-46d4-8929-6def26f4f206',
        url: '/Data/Accordion/Home-Page-Accordion/Accordion-4',
        name: 'Accordion 4',
        displayName: 'Accordion 4',
        fields: {
          image: {
            value: {},
          },
          topDescription: {
            value:
              '<p><strong>Doloribus sunt velit consequatur et architecto beatae.</strong></p>\n<p>Sapiente vel dolorum illum. Repudiandae adipisci perspiciatis perferendis aliquam est. Porro velit exercitationem minima delectus porro rerum sit incidunt. Possimus dolorum sed qui id dolorem unde ratione quasi et.<br />\n&nbsp;<br />\nDoloribus aliquam non eum voluptatem possimus quidem voluptas provident. Necessitatibus ut animi inventore nihil. Blanditiis quidem saepe sapiente aut unde modi reiciendis est magnam. Sint ut sequi labore.<br />\n&nbsp;<br />\nAtque aut deleniti non quia consequatur ipsa voluptas. Cum qui aspernatur. Est architecto corporis veniam voluptatem. Alias tempore velit quaerat est possimus laudantium dignissimos itaque. Temporibus consectetur dolor voluptatum dignissimos mollitia neque laudantium aliquam consequatur.</p>\n<div>&nbsp;</div>',
          },
          video: {
            value: '',
          },
          accordionLabel: {
            value: 'Accordion 4',
          },
          bottomDescription: {
            value:
              '<p><strong>Doloribus sunt velit consequatur et architecto beatae.</strong></p>\n<p>Sapiente vel dolorum illum. Repudiandae adipisci perspiciatis perferendis aliquam est. Porro velit exercitationem minima delectus porro rerum sit incidunt. Possimus dolorum sed qui id dolorem unde ratione quasi et.<br />\n&nbsp;<br />\nDoloribus aliquam non eum voluptatem possimus quidem voluptas provident. Necessitatibus ut animi inventore nihil. Blanditiis quidem saepe sapiente aut unde modi reiciendis est magnam. Sint ut sequi labore.<br />\n&nbsp;<br />\nAtque aut deleniti non quia consequatur ipsa voluptas. Cum qui aspernatur. Est architecto corporis veniam voluptatem. Alias tempore velit quaerat est possimus laudantium dignissimos itaque. Temporibus consectetur dolor voluptatum dignissimos mollitia neque laudantium aliquam consequatur.</p>\n<div>&nbsp;</div>',
          },
        },
      },
    ],
    description: {
      value:
        'Placeholder text. Voluptatem officiis quibusdam quibusdam eos culpa rem ea occaecati est.',
    },
    title: {
      value: 'Home Page Accordion',
    },
    CTA: {
      value: {
        text: 'Our Story',
        anchor: '',
        linktype: 'internal',
        class: '',
        title: '',
        querystring: '',
        id: '{6FB54441-4E8F-417E-AF8D-07DC7ED3C09F}',
        href: '/en-US/Our-Story',
      },
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
