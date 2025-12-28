import type { Schema, Struct } from '@strapi/strapi';

export interface IncludedItemsListofItems extends Struct.ComponentSchema {
  collectionName: 'components_included_items_listof_items';
  info: {
    displayName: 'listofItems';
    icon: 'bulletList';
  };
  attributes: {
    format: Schema.Attribute.String;
    names: Schema.Attribute.String;
  };
}

export interface ListOfFaqsFaqs extends Struct.ComponentSchema {
  collectionName: 'components_list_of_faqs_faqs';
  info: {
    displayName: 'Faqs';
    icon: 'bulletList';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    questions: Schema.Attribute.Text;
  };
}

export interface ListOfTechTechStack extends Struct.ComponentSchema {
  collectionName: 'components_list_of_tech_tech_stacks';
  info: {
    displayName: 'techStack';
    icon: 'code';
  };
  attributes: {
    TechName: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'included-items.listof-items': IncludedItemsListofItems;
      'list-of-faqs.faqs': ListOfFaqsFaqs;
      'list-of-tech.tech-stack': ListOfTechTechStack;
    }
  }
}
