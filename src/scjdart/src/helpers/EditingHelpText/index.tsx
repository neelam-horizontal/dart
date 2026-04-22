// Global
import { Text } from '@sitecore-jss/sitecore-jss-nextjs';
import { tv } from 'tailwind-variants';

// Lib
import useExperienceEditor from 'lib/use-experience-editor';

export const MissingDataSourceText = 'Component is missing Data Source';
export const MissingDataSourceTextGraphQL =
  'The component is added successfully. You need to edit and publish the datasource from content editor to verify. Once published, the component should be visible here.';

export type EditingHelpTextProps = {
  text: string;
  block?: boolean;
};

const tailwindVariants = tv({
  slots: {
    base: ['mb-2', 'ee-help-text-highlight', 'text-sm'],
  },
  variants: {
    displayBlock: {
      true: {
        base: ['block'],
      },
      false: {
        base: ['inline-block'],
      },
    },
  },
});

const EditingHelpText = ({ text, block }: EditingHelpTextProps): JSX.Element => {
  const isExperienceEditor = useExperienceEditor();
  const { base } = tailwindVariants();
  return isExperienceEditor ? (
    <span className={base({ displayBlock: block })} data-testid="editing-help-text">
      <Text encode={false} field={{ value: text }} tag="strong" />
    </span>
  ) : (
    <></>
  );
};

export default EditingHelpText;

export type MissingDataSourceProps = {
  graphQL?: boolean;
};

export const MissingDataSource = ({ graphQL }: MissingDataSourceProps): JSX.Element => {
  const isExperienceEditor = useExperienceEditor();

  return graphQL && isExperienceEditor ? (
    <EditingHelpText text={MissingDataSourceTextGraphQL} block />
  ) : (
    <EditingHelpText text={MissingDataSourceText} block />
  );
};
