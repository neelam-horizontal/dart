// Global
import { LinkField, Text } from '@sitecore-jss/sitecore-jss-nextjs';
import { Splide } from '@splidejs/react-splide';
import { isArray } from 'lodash';
import React, { useEffect, useState } from 'react';
import { tv } from 'tailwind-variants';

// Lib
import { ComponentProps } from 'lib/component-props';
import { useTheme } from 'lib/context/ThemeContext';
import { CardComponents } from 'lib/templates/Feature.Dart.model';
import { ItemEx } from 'lib/templates/_.Sitecore.Override';

// Local
import Carousel from 'components/authorable/Carousel/Carousel';
import Container from 'components/authorable/Layout/DartContainer/DartContainer';
import Button from 'helpers/Button/Button';
import ImageWrapper from 'helpers/ImageWrapper/ImageWrapper';
import RichTextA11yWrapper from 'helpers/RichTextA11yWrapper/RichTextA11yWrapper';
import Label from 'helpers/Label/Label';
import SVG from 'helpers/SVG/SVG';
import { stripHtml } from 'lib/utils/regex';
import LegalDisclaimer from 'helpers/LegalDisclaimer/LegalDisclaimer';

export type ArticleCard = ItemEx & CardComponents.ArticleCard.ArticleCardItem & NumOfCards;

interface NumOfCards {
  numOfCards: number | undefined;
}

export type ArticleCardProps = ComponentProps & CardComponents.ArticleCard.ArticleCardsList;

type AlignCTA = 'BottomCenter' | 'TopRight' | undefined;

type CardOrientation = 'TwoColumns' | 'ThreeColumns' | undefined;

const tailwindVariantsArticleCard = tv({
  defaultVariants: {},
  slots: {
    componentBG: ['bg-components-article-card-listing-color-default-bg'],
    base: [
      'py-components-article-card-listing-spacing-small-padding-y',
      'px-components-article-card-listing-spacing-small-padding-x',
      'md:py-components-article-card-listing-spacing-large-padding-y',
      'md:px-components-article-card-listing-spacing-large-padding-x',
    ],
    contentWrapper: [
      'flex',
      'flex-col',
      'gap-components-top-title-spacing-small-margin-bottom',
      'md:gap-components-top-title-spacing-large-margin-bottom',
    ],
    titleAndDescriptionWrapperOuter: [
      'w-full',
      'flex',
      'flex-col',
      'md:flex-row',
      'justify-between',
      'md:gap-x-components-top-title-spacing-large-body-margin-right',
    ],
    titleAndDescriptionWrapperInner: ['flex', 'flex-col', 'flex-1'],
    titleText: [
      'font-header-small-large',
      'leading-header-small-large',
      'text-header-small-large',
      'text-components-article-card-listing-color-default-title',
      'md:font-header-large-large',
      'md:leading-header-large-large',
      'md:text-header-large-large',
      'md:mb-components-top-title-spacing-large-title-margin-bottom',
      'mb-components-top-title-spacing-small-title-margin-bottom',
    ],
    descriptionText: [
      'font-bodySans-small',
      'leading-bodySans-small',
      'text-bodySans-small',
      'text-components-article-card-listing-color-default-copy',
      'md:font-bodySans-medium',
      'md:leading-bodySans-medium',
      'md:text-bodySans-medium',
      'mb-components-top-title-spacing-small-body-margin-bottom',
      'md:mb-0',
    ],
    svgWrapper: [
      'mt-components-top-title-spacing-small-body-margin-bottom',
      'md:mt-components-top-title-spacing-large-body-margin-bottom',
    ],
    svgClass: ['[&>*]:h-full', '[&>*]:w-full', 'fill-colors-accent-1-400'],
    articleCardCarousel: ['w-full', '[&_li]:flex'],
    contentCarousel: [
      'flex-1',
      'flex-col',
      'flex',
      'max-lg:px-0',
      'max-lg:py-0',
      'order-2',
      'lg:order-1',
    ],
    contentCarouselTrack: [
      'mb-components-product-card-listing-spacing-small-card-margin-bottom',
      'md:mb-components-product-card-listing-spacing-large-card-margin-bottom',
    ],
    controlContainerClasses: [
      'flex',
      'gap-6',
      'md:px-components-hero-homepage-spacing-large-padding-x',
      'items-center',
      'justify-center',
      'md:justify-end',
    ],
    ctaWrapper: [],
    buttonClasses: [
      'group',
      'w-[2.5rem]',
      'h-[2.5rem]',
      'fill-components-button-color-outline-brand-default-stroke',
      'border-components-button-color-outline-brand-default-stroke',
      'disabled:border-components-button-color-outline-brand-disabled-stroke',
      'disabled:bg-transparent',
      'disabled:fill-components-button-color-outline-brand-disabled-stroke',
      'border-components-button-color-outline-white-outline-stroke',
      'border-[3px]',
      'rounded-themes-radius-large-button',
      'mr-2',
      'hover:fill-components-button-color-outline-brand-hover-text',
      'hover:border-components-button-color-outline-brand-hover-bg',
      'hover:bg-components-button-color-outline-brand-hover-bg',
      'active:bg-components-button-color-outline-white-pressed-bg',
      'active:border-components-button-color-outline-white-pressed-stroke',
      'disabled:pointer-events-none',
      'items-center',
      'justify-center',
      'inline-flex',
    ],
    iconClasses: [
      'hover:fill-components-button-color-outline-brand-hover-text',
      'group-disabled:fill-components-button-color-outline-brand-disabled-stroke',
    ],
    playPauseFill: ['fill-components-button-color-outline-brand-default-stroke'],
    iconNext: ['chevron_right'],
    iconPrev: ['chevron_left'],
    articleCardListing: [
      'w-full',
      'flex',
      'gap-components-article-card-listing-spacing-large-card-space-between',
    ],
    articleCard: ['w-full', 'flex'],
    disclaimerClasses: ['pt-spacing-spacing-5'],
  },
  variants: {
    alignCTA: {
      BottomCenter: {
        titleAndDescriptionWrapperOuter: ['text-center'],
        ctaWrapper: ['text-center'],
      },
      TopRight: {
        ctaWrapper: [],
      },
    },
    cardOrientation: {
      TwoColumns: {
        articleCard: ['md:w-1/2'],
      },
      ThreeColumns: {
        articleCard: ['md:w-1/3'],
      },
    },
  },
});

const tailwindVariantsArticleSingleCard = tv({
  slots: {
    cardWrapper: [
      'flex',
      'flex-wrap',
      'w-full',
      'rounded-themes-radius-large-card',
      'bg-components-article-card-color-bg',
      'gap-components-article-card-listing-spacing-large-card-space-between',
      'overflow-hidden',
    ],
    card: ['w-full', 'flex', 'flex-col'],
    cardHead: [
      'px-components-article-card-spacing-small-padding-image-x',
      'pt-components-article-card-spacing-small-padding-image-y',
      'md:px-components-article-card-spacing-large-padding-image-x',
      'md:pt-components-article-card-spacing-large-padding-image-y',
    ],
    cardMedia: [
      'w-full',
      'h-auto',
      'object-cover',
      'rounded-tl-components-article-card-spacing-large-image-radius-tl',
      'rounded-tr-components-article-card-spacing-large-image-radius-tr',
      'rounded-bl-components-article-card-spacing-large-image-radius-bl',
      'rounded-br-components-article-card-spacing-large-image-radius-br',
    ],
    cardBody: [
      'h-full',
      'flex',
      'flex-col',
      'justify-between',
      'px-components-article-card-spacing-large-padding-content-x',
      'py-components-article-card-spacing-large-padding-content-y',
    ],
    cardContentWrapper: [],
    labelContainer: ['mb-components-article-hero-spacing-large-label-share-margin-bottom'],
    labelbg: ['bg-components-article-card-color-bg'],
    cardTitleText: [
      'font-header-small-xSmall',
      'text-header-small-xSmall',
      'text-components-article-card-color-title',
      'leading-header-small-xSmall',
      'md:font-header-large-xSmall',
      'md:text-header-large-xSmall',
      'md:leading-header-large-xSmall',
      'mb-components-article-card-spacing-large-title-margin-bottom',
    ],
    cardSubtitleText: [
      'font-bodySans-small-semibold',
      'text-bodySans-small-semibold',
      'text-components-article-card-color-subtitle',
      'leading-bodySans-small-semibold',
      'md:font-bodySans-medium-semibold',
      'md:text-bodySans-medium-semibold',
      'md:leading-bodySans-medium-semibold',
      'mb-components-article-card-spacing-large-title-margin-bottom',
    ],
    cardDescriptionText: [
      'font-bodySans-small',
      'text-components-article-card-color-copy',
      'leading-bodySans-small',
      'line-clamp-4',
      'mb-components-article-card-spacing-large-copy-margin-bottom',
    ],
    cardCtaWrapper: [
      'flex',
      'flex-wrap',
      '[&>*]:flex-1',
      'gap-components-product-card-spacing-large-button-space-between',
      'justify-between',
    ],
    cardPrimaryCTA: ['w-full'],
    cardSecondaryCTA: ['w-full'],
  },
  variants: {},
});

const ArticleSingleCard = (props: ArticleCard): JSX.Element => {
  const {
    card,
    cardWrapper,
    cardHead,
    cardBody,
    cardContentWrapper,
    labelContainer,
    labelbg,
    cardTitleText,
    cardSubtitleText,
    cardDescriptionText,
    cardCtaWrapper,
    cardPrimaryCTA,
    cardSecondaryCTA,
    cardMedia,
  } = tailwindVariantsArticleSingleCard({});

  const { description, image, primaryCTA, secondaryCTA, subTitle, headline, label } =
    props?.fields || {};

  const { id, name } = props || {};

  const labelLink = label?.fields?.link;

  return (
    <React.Fragment>
      <div className={cardWrapper()} data-component="authorable/cards/articlecard">
        <div className={card()}>
          {image?.value?.src && (
            <div className={cardHead()}>
              <ImageWrapper className={cardMedia()} field={image} layout="intrinsic" />
            </div>
          )}
          <div className={cardBody()}>
            <div className={cardContentWrapper()}>
              {labelLink?.value?.href && (
                <Label
                  className={labelContainer()}
                  color={'white'}
                  backgroundColor={labelbg()}
                  link={label?.fields?.link as LinkField}
                />
              )}
              {headline?.value && (
                <div className={cardTitleText()}>
                  <Text encode={false} field={headline} tag="h2" />
                </div>
              )}
              {subTitle?.value && (
                <div className={cardSubtitleText()}>
                  <Text encode={false} field={subTitle} tag="span" />
                </div>
              )}
              {description?.value && (
                <div className={cardDescriptionText()}>
                  <RichTextA11yWrapper field={description} />
                </div>
              )}
            </div>
            <div className={cardCtaWrapper()}>
              {primaryCTA?.value?.text && (
                <div className={cardPrimaryCTA()}>
                  <Button
                    srOnlyText={stripHtml(headline?.value as string)}
                    href={primaryCTA?.value?.href}
                    label={primaryCTA?.value?.text}
                    tag="a"
                    fullWidth
                    type="filled"
                    gtmEvent={{
                      event: 'cta_click',
                      type: 'primary',
                      'gtm.element.dataset.gtmLinkUrl': primaryCTA?.value?.href,
                      'gtm.element.dataset.gtmLinkName': primaryCTA?.value?.text,
                      'gtm.element.dataset.gtmDatasourceId': id,
                      'gtm.element.dataset.gtmDatasourceName': name,
                    }}
                  />
                </div>
              )}
              {secondaryCTA?.value?.text && (
                <div className={cardSecondaryCTA()}>
                  <Button
                    href={secondaryCTA?.value?.href}
                    label={secondaryCTA?.value?.text}
                    tag="a"
                    fullWidth
                    type="outline"
                    gtmEvent={{
                      event: 'cta_click',
                      type: 'secondary',
                      'gtm.element.dataset.gtmLinkUrl': secondaryCTA?.value?.href,
                      'gtm.element.dataset.gtmLinkName': secondaryCTA?.value?.text,
                      'gtm.element.dataset.gtmDatasourceId': id,
                      'gtm.element.dataset.gtmDatasourceName': name,
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

const ArticleCard = (props: ArticleCardProps): JSX.Element => {
  const { componentName, dataSource } = props?.rendering || {};
  const { articleCards, description, primaryCTA, title, enablePattern, disclaimerText } =
    props?.fields || {};
  const { alignCTA, autoPlay } = props?.params || {};

  const isBrowser = typeof window !== 'undefined';

  const [breakpoints, setBreakpoints] = useState('xs');
  const [windowSize, setWindowSize] = useState({
    width: isBrowser ? window.innerWidth : 0,
    height: isBrowser ? window.innerHeight : 0,
  });

  const { themeName } = useTheme();

  useEffect(() => {
    if (!isBrowser) {
      return; // Exit if it's not running in the browser
    }

    // Handle window resize
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Listen Event
    window.addEventListener('resize', handleResize);

    // Initial check
    handleResize();

    if (isBrowser) {
      if (windowSize.width >= 1440) {
        setBreakpoints('lg');
      } else if (windowSize.width >= 996) {
        setBreakpoints('md');
      } else if (windowSize.width >= 320) {
        setBreakpoints('sm');
      }
    }

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isBrowser, breakpoints, windowSize.width]); // Include isBrowser in the dependency array

  if (!props.fields) return <></>;

  // Ref for the slider
  const contentRef = React.createRef<Splide>();
  const cardOrientationType =
    articleCards && articleCards?.length <= 2 ? 'TwoColumns' : 'ThreeColumns';

  // Default slide per page
  let slidePerPage = 1;

  // If breakpoint is md or lg then set the slider per page to 3
  if (breakpoints === 'md' || breakpoints === 'lg') {
    slidePerPage = 3;
  }

  const {
    componentBG,
    base,
    contentWrapper,
    titleAndDescriptionWrapperOuter,
    titleAndDescriptionWrapperInner,
    titleText,
    descriptionText,
    ctaWrapper,
    svgClass,
    svgWrapper,
    articleCardCarousel,
    contentCarousel,
    contentCarouselTrack,
    controlContainerClasses,
    buttonClasses,
    iconClasses,
    playPauseFill,
    iconPrev,
    iconNext,
    articleCardListing,
    articleCard,
    disclaimerClasses,
  } = tailwindVariantsArticleCard({
    alignCTA: alignCTA as AlignCTA,
    cardOrientation: cardOrientationType as CardOrientation,
  });

  // Unique id for component
  const id = props?.params?.RenderingIdentifier;

  return (
    <div className={componentBG()} id={id ? id : undefined}>
      <Container>
        <div
          className={base()}
          data-component="authorable/general/articlecard"
          data-testid="articlecard"
        >
          <div className={contentWrapper()}>
            {title?.value && primaryCTA?.value?.href && (
              <div className="w-full">
                <div className={titleAndDescriptionWrapperOuter()}>
                  <div className={titleAndDescriptionWrapperInner()}>
                    {title?.value && (
                      <Text className={titleText()} encode={false} field={title} tag="p" />
                    )}
                    {description?.value && (
                      <Text
                        className={descriptionText()}
                        encode={false}
                        field={description}
                        tag="p"
                      />
                    )}
                  </div>
                  {primaryCTA?.value && alignCTA == 'TopRight' && (
                    <div className={ctaWrapper()}>
                      <Button
                        href={primaryCTA?.value?.href}
                        label={primaryCTA?.value.text}
                        tag="a"
                        type="outline"
                        gtmEvent={{
                          event: 'cta_click',
                          type: 'primary',
                          'gtm.element.dataset.gtmLinkUrl': primaryCTA?.value?.href,
                          'gtm.element.dataset.gtmLinkName': primaryCTA?.value?.text,
                          'gtm.element.dataset.gtmDatasourceId': dataSource,
                          'gtm.element.dataset.gtmComponentName': componentName,
                        }}
                      />
                    </div>
                  )}
                </div>
                {enablePattern?.value && (
                  <div className={svgWrapper()}>
                    <SVG
                      className={svgClass()}
                      svg={`rule-lines/Breakpoint=Large,Brand=${themeName}`}
                    />
                  </div>
                )}
              </div>
            )}
            <div className={articleCardCarousel()}>
              {(isArray(articleCards) && breakpoints === 'sm' && articleCards?.length > 1) ||
              (isArray(articleCards) && articleCards?.length > 3) ? (
                <Carousel
                  autoPlay={autoPlay}
                  hasTrack={false}
                  ref={contentRef}
                  carouselClasses={contentCarousel()}
                  trackClasses={contentCarouselTrack()}
                  gtmEvent={{
                    'gtm.element.dataset.gtmDatasourceId': dataSource,
                    'gtm.element.dataset.gtmComponentName': componentName,
                  }}
                  options={{
                    arrows: true,
                    type: 'slide',
                    autoplay: true,
                    drag: true,
                    isNavigation: false,
                    rewind: false,
                    interval: 3600,
                    perPage: slidePerPage,
                    pagination: false,
                    trimSpace: false,
                    gap: 24,
                    padding: { left: 0, right: '6.5%' },
                    mediaQuery: 'max',
                    breakpoints: {
                      1400: {
                        perPage: 2,
                        gap: 10,
                        padding: { left: 0, right: 24 },
                      },
                      991: {
                        perPage: 1,
                        gap: 10,
                        padding: { left: 0, right: 24 },
                      },
                    },
                  }}
                  carouselControls={{
                    controlContainerClasses: controlContainerClasses(),
                    buttonClasses: buttonClasses(),
                    buttons: {
                      classes: iconClasses(),
                      prev: {
                        icon: iconPrev(),
                      },
                      next: {
                        icon: iconNext(),
                      },
                      playPause: playPauseFill(),
                    },
                    paginationVariant: 'white',
                  }}
                >
                  {articleCards?.map((item: ArticleCard, key) => {
                    return (
                      <React.Fragment key={key}>
                        <ArticleSingleCard {...item} numOfCards={articleCards?.length} />
                      </React.Fragment>
                    );
                  })}
                </Carousel>
              ) : (
                <div className={articleCardListing()}>
                  {articleCards?.map((item: ArticleCard, key) => {
                    return (
                      <React.Fragment key={key}>
                        <div className={articleCard()}>
                          <ArticleSingleCard {...item} numOfCards={3} />
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              )}
            </div>
            {primaryCTA?.value?.text && alignCTA == 'BottomCenter' && (
              <div className={ctaWrapper()}>
                <Button
                  label={primaryCTA?.value.text}
                  type="outline"
                  tag="a"
                  href={primaryCTA?.value?.href}
                  gtmEvent={{
                    event: 'cta_click',
                    type: 'primary',
                    'gtm.element.dataset.gtmLinkUrl': primaryCTA?.value?.href,
                    'gtm.element.dataset.gtmLinkName': primaryCTA?.value?.text,
                    'gtm.element.dataset.gtmDatasourceId': dataSource,
                    'gtm.element.dataset.gtmComponentName': componentName,
                  }}
                />
              </div>
            )}
          </div>
          {disclaimerText?.value != '' && (
            <LegalDisclaimer
              disclaimerText={disclaimerText}
              disclaimerClasses={disclaimerClasses()}
            />
          )}
        </div>
      </Container>
    </div>
  );
};

export default ArticleCard;
