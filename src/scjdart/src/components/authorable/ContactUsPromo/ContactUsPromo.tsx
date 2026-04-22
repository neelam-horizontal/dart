// Global
import { Text } from '@sitecore-jss/sitecore-jss-nextjs';
import React from 'react';
import { tv } from 'tailwind-variants';

// Lib
import { DartComponents } from 'lib/templates/Feature.Dart.model';
import { ComponentProps } from 'lib/component-props';

// Local
import Container from 'components/authorable/Layout/DartContainer/DartContainer';
import Button from 'helpers/Button/Button';
import RichTextA11yWrapper from 'helpers/RichTextA11yWrapper/RichTextA11yWrapper';

export type ContactUsPromoProps = ComponentProps & DartComponents.ContactUs.ContactUsPromo;

type AlignmentType = 'Center' | 'Left' | undefined;

type BgColorType = 'BrandColor' | 'Default' | 'Light' | undefined;

const tailwindVariants = tv({
  slots: {
    componentBG: [],
    base: [
      'flex',
      'py-components-promo-spacing-small-padding-content-y',
      'px-components-promo-spacing-small-padding-content-x',
      'md:py-components-contact-us-promo-spacing-large-padding-y',
      'md:px-components-contact-us-promo-spacing-large-padding-x',
    ],
    contentContainer: [
      'flex',
      'flex-col',
      'md:flex-1',
      'gap-components-contact-us-promo-spacing-small-title-margin-bottom',
    ],
    headlineText: [
      'font-header-small-medium',
      'leading-header-small-medium',
      'text-header-small-medium',
      'md:font-header-large-medium',
      'md:leading-header-large-medium',
      'md:text-header-large-medium',
    ],
    descriptionText: [
      'font-bodySans-medium',
      'leading-bodySans-medium',
      'text-bodySans-medium',
      'md:font-bodySans-large',
      'md:leading-bodySans-large',
      'md:text-bodySans-large',
    ],
    ctaContainer: [
      'flex',
      'flex-col-reverse',
      'gap-components-promo-spacing-large-buttons-space-between',
      'md:items-center',
    ],
  },
  variants: {
    background: {
      BrandColor: {
        componentBG: ['bg-components-promo-color-brand-bg'],
        headlineText: ['text-components-promo-color-brand-title'],
        descriptionText: ['text-components-promo-color-brand-body'],
      },
      Default: {
        componentBG: ['bg-components-promo-color-default-bg'],
        headlineText: ['text-components-promo-color-default-title'],
        descriptionText: ['text-components-promo-color-default-body'],
      },
      Light: {
        componentBG: ['bg-components-promo-color-light-bg'],
        headlineText: ['text-components-promo-color-light-title'],
        descriptionText: ['text-components-promo-color-light-body'],
      },
    },
    alignment: {
      Center: {
        base: [
          'flex-col',
          'gap-y-components-contact-us-promo-spacing-small-margin-y',
          'md:gap-y-components-contact-us-promo-spacing-large-margin-y',
        ],
        contentContainer: [
          'md:items-center',
          'md:gap-y-components-promo-spacing-large-title-margin-bottom',
        ],
        ctaContainer: ['md:flex-row', 'md:justify-center'],
      },
      Left: {
        base: [
          'flex-col',
          'gap-y-components-contact-us-promo-spacing-small-margin-y',
          'md:flex-row',
          'md:gap-x-components-contact-us-promo-spacing-large-content-margin-right',
        ],
        contentContainer: [
          'items-start',
          'md:gap-y-components-contact-us-promo-spacing-large-margin-y',
        ],
        ctaContainer: ['md:flex-row-reverse', 'md:justify-end'],
      },
    },
  },
});

const ContactUsPromo = (props: ContactUsPromoProps): JSX.Element => {
  const { description, title, primaryCTA, secondaryCTA } = props?.fields || {};
  const { alignContent, backgroundColor } = props?.params || {};
  const { base, componentBG, contentContainer, headlineText, descriptionText, ctaContainer } =
    tailwindVariants({
      alignment: alignContent as AlignmentType,
      background: backgroundColor as BgColorType,
    });
  if (!props.fields) return <>ContactUsPromo Component</>;
  // Unique id for component
  const id = props?.params?.RenderingIdentifier;
  return (
    <div
      className={componentBG()}
      data-component="authorable/contactuspromo"
      id={id ? id : undefined}
    >
      <Container fullWidth>
        <div className={base()}>
          <div className={contentContainer()}>
            {title?.value && (
              <Text className={headlineText()} encode={false} tag="h2" field={title} />
            )}

            {description?.value && (
              <RichTextA11yWrapper className={descriptionText()} field={description} />
            )}
          </div>
          <div className={ctaContainer()}>
            {primaryCTA?.value?.text && primaryCTA?.value?.href && (
              <Button
                color={backgroundColor === 'BrandColor' ? 'white' : 'brand'}
                label={primaryCTA.value.text}
                title={primaryCTA?.value?.title}
                type="outline"
                tag="a"
                href={primaryCTA.value.href}
                target={primaryCTA?.value?.target}
              />
            )}
            {secondaryCTA?.value?.text && secondaryCTA?.value?.href && (
              <Button
                color={backgroundColor === 'BrandColor' ? 'white' : 'brand'}
                label={secondaryCTA.value.text}
                title={secondaryCTA?.value?.title}
                type="filled"
                tag="a"
                href={secondaryCTA.value.href}
                target={secondaryCTA?.value?.target}
              />
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};
export default ContactUsPromo;
