// Global
import { Text } from '@sitecore-jss/sitecore-jss-nextjs';
import { Splide } from '@splidejs/react-splide';
import React from 'react';
import { tv } from 'tailwind-variants';

// Lib
import { HeroComponents } from 'lib/templates/Feature.Dart.model';
import { ComponentProps } from 'lib/component-props';
import { useTheme } from 'lib/context/ThemeContext';
import { ComponentVariants } from 'lib/context/ComponentVariants';

// Local
import Carousel from 'components/authorable/Carousel/Carousel';
import Container from 'components/authorable/Layout/DartContainer/DartContainer';
import Button from 'helpers/Button/Button';
import ImageWrapper from 'helpers/ImageWrapper/ImageWrapper';
import Label, { ColorTypes } from 'helpers/Label/Label';
import LinkWrapper from 'helpers/LinkWrapper/LinkWrapper';
import RichTextA11yWrapper from 'helpers/RichTextA11yWrapper/RichTextA11yWrapper';
import SVG from 'helpers/SVG/SVG';
import LegalDisclaimer from 'helpers/LegalDisclaimer/LegalDisclaimer';

export type Hero = HeroComponents.HomepageHero.HomepageHeroSlide;

export type HomepageHeroProps = ComponentProps & HeroComponents.HomepageHero.HomepageHeroSlideList;

const HomepageHeroDefaultComponent = (props: HomepageHeroProps): JSX.Element => (
  <div className={`component HomepageHero ${props?.params?.styles}`}>
    <div className="component-content">
      <span className="is-empty-hint">Homepage Hero</span>
    </div>
  </div>
);

export const HomepageHero = (props: HomepageHeroProps): JSX.Element => {
  const { heroSlideList, enablePattern, disclaimerText } = props?.fields || {};
  const { autoPlay, RenderingIdentifier, styles } = props?.params || {};
  const { componentName, dataSource } = props?.rendering || {};

  const { themeName } = useTheme();
  const componentVariants = ComponentVariants();

  const alignment = !!props.params.leftImage;
  const contentRef = React.createRef<Splide>();
  const id = RenderingIdentifier || undefined;
  const imageRef = React.createRef<Splide>();

  const tailwindVariants = tv({
    slots: {
      base: [
        styles,
        'bg-components-hero-homepage-color-bg',
        'component-content',
        'component',
        'flex-col',
        'flex',
        'overflow-hidden',
        'relative',
        'md:flex-row',
        'md:rounded-components-hero-homepage-spacing-large-container-radius',
      ],
      baseWrapper: [
        'p-components-hero-homepage-spacing-large-container-padding',
        'bg-components-hero-homepage-color-container-bg',
      ],
      homeHeroLhsWrapper: [
        'lhs-wrapper',
        'flex-1',
        'item-center',
        'justify-center',
        'flex',
        'flex-col',
        'order-2',
        'md:max-w-[50%]',
      ],
      homeHeroRhsWrapper: ['rhs-wrapper', 'flex-1', 'order-1'],
      contentCarousel: [
        'flex-1',
        'flex-col',
        'flex',
        'max-lg:px-components-hero-internal-spacing-small-padding-x',
        'max-lg:py-components-hero-homepage-spacing-small-padding-y',
        'order-1',
        'md:py-components-hero-homepage-spacing-large-padding-y',
        'justify-center',
      ],
      contentCarouselTrack: [
        'mb-components-hero-homepage-spacing-large-content-copy-margin-bottom !overflow-visible',
      ],
      descriptionWrapper: [
        'font-bodySans-medium',
        'leading-bodySans-medium',
        'text-bodySans-medium',
        'md:font-bodySans-large',
        'md:leading-bodySans-large',
        'md:text-bodySans-large',
        'mb-components-hero-homepage-spacing-small-content-copy-margin-bottom',
        'text-components-hero-homepage-color-body',
        'md:mb-components-hero-homepage-spacing-large-content-copy-margin-bottom',
      ],
      headlineText: [
        'font-header-small-large',
        'leading-header-small-large',
        'text-header-small-large',
        'text-components-hero-homepage-color-header',
        'md:font-header-large-large',
        'md:leading-header-large-large',
        'md:text-header-large-large',
      ],
      headlineTextWrapper: [
        'mb-components-hero-homepage-spacing-small-content-title-margin-bottom',
        'md:mb-components-hero-homepage-spacing-large-content-title-margin-bottom',
      ],
      heroSlideSvgLarge: [
        'absolute',
        'h-full',
        'hidden',
        'top-0',
        '[&>*]:h-full',
        '[&>*]:w-auto',
        'md:block',
      ],
      heroSlideSvgSmall: ['absolute', 'bottom-0', 'w-full', 'md:hidden'],
      heroSlideWrapper: [
        'aspect-picture',
        'bg-cover',
        'bg-top',
        'h-full',
        'relative',
        'md:aspect-none',
        'md:bg-center',
      ],
      imageCarousel: ['flex-1', 'order-1', 'h-full'],
      imageCarouselTrack: [
        'h-full',
        'md:rounded-r-components-hero-homepage-spacing-large-container-radius',
        '[&>ul>li]:w-full',
        '[&>ul>li]:h-full',
      ],
      label: [
        'md:mb-components-hero-homepage-spacing-large-content-margin-bottom',
        'mb-components-hero-homepage-spacing-small-content-copy-margin-bottom',
      ],
      primaryCtaLinkWrapper: ['HomepageHero-primaryCTA'],
      primaryCtaWrapper: ['field-HomepageHeroCTA', 'flex-col', 'flex', 'gap-4', 'md:flex-row'],
      playPauseFill: ['fill-components-hero-homepage-color-play-pause'],
      secondaryCtaLinkWrapper: ['HomepageHero-secondaryCTA'],
      subTitleWrapper: [
        'font-header-large-xSmall',
        'leading-header-large-xSmall',
        'text-header-large-xSmall',
        'mb-components-hero-homepage-spacing-small-content-subtitle-margin-bottom',
        'text-components-hero-homepage-color-sub-header',
        'md:mb-components-hero-homepage-spacing-large-content-subtitle-margin-bottom',
      ],
      legalDisclaimerText: ['order-1', 'md:px-components-hero-homepage-spacing-large-padding-x'],
    },
    variants: {
      alignment: {
        true: {
          contentCarousel: ['md:order-2'],
          heroSlideSvgLarge: ['right-[-1px]', '-scale-x-100'],
          imageCarousel: ['md:order-1'],
          homeHeroLhsWrapper: ['md:order-2'],
          homeHeroRhsWrapper: ['md:order-1'],
        },
        false: {
          contentCarousel: ['md:order-1'],
          heroSlideSvgLarge: ['left-0'],
          imageCarousel: ['md:order-2'],
          homeHeroLhsWrapper: ['md:order-1'],
          homeHeroRhsWrapper: ['md:order-2'],
        },
      },
    },
  });

  const {
    base,
    baseWrapper,
    contentCarousel,
    contentCarouselTrack,
    descriptionWrapper,
    headlineText,
    headlineTextWrapper,
    heroSlideSvgLarge,
    heroSlideSvgSmall,
    heroSlideWrapper,
    imageCarousel,
    imageCarouselTrack,
    label,
    primaryCtaLinkWrapper,
    primaryCtaWrapper,
    playPauseFill,
    secondaryCtaLinkWrapper,
    subTitleWrapper,
    legalDisclaimerText,
    homeHeroLhsWrapper,
    homeHeroRhsWrapper,
  } = tailwindVariants({
    alignment: alignment ? true : false,
  });

  React.useEffect(() => {
    if (
      contentRef.current &&
      contentRef.current.splide &&
      imageRef.current &&
      imageRef.current.splide
    ) {
      contentRef.current.splide.sync(imageRef.current.splide);
    }
  }, [contentRef, imageRef]);

  const disclaimer = disclaimerText?.value ? (
    <LegalDisclaimer disclaimerText={disclaimerText} disclaimerClasses={legalDisclaimerText()} />
  ) : undefined;

  if (heroSlideList) {
    {
      return (
        <Container fullWidth>
          <div className={baseWrapper()}>
            <div className={base()} data-component="authorable/heroes/homepagehero" id={id}>
              <div className={homeHeroLhsWrapper()}>
                <Carousel
                  disclaimer={disclaimer}
                  autoPlay={autoPlay !== 'Off' ? 'On' : autoPlay}
                  hasTrack={false}
                  gtmEvent={{
                    'gtm.element.dataset.gtmDatasourceId': dataSource,
                    'gtm.element.dataset.gtmComponentName': componentName,
                  }}
                  ref={contentRef}
                  carouselClasses={contentCarousel()}
                  trackClasses={contentCarouselTrack()}
                  carouselControls={{
                    buttons: {
                      prev: {
                        icon: 'chevron_left',
                      },
                      next: {
                        icon: 'chevron_right',
                      },
                      playPause: playPauseFill(),
                    },
                    navigationButtonVariant: componentVariants.heroHomepage.carousel.navigation as
                      | 'white'
                      | 'brand',
                    paginationVariant: componentVariants.heroHomepage.carousel
                      .pagination as ColorTypes,
                  }}
                >
                  {heroSlideList.map((heroSlide: Hero, index) => {
                    return (
                      <React.Fragment key={index}>
                        {heroSlide?.fields?.eyebrowText?.value && (
                          <Label
                            className={label()}
                            text={heroSlide?.fields?.eyebrowText}
                            color={componentVariants.heroHomepage.label as ColorTypes}
                            backgroundColor="bg-components-hero-homepage-color-bg"
                          />
                        )}
                        <div className={headlineTextWrapper()}>
                          <Text
                            className={headlineText()}
                            encode={false}
                            field={heroSlide?.fields?.headline}
                            tag="h2"
                          />
                        </div>
                        {heroSlide?.fields?.subTitle?.value !== '' && (
                          <div className={subTitleWrapper()}>
                            <RichTextA11yWrapper field={heroSlide?.fields?.subTitle} />
                          </div>
                        )}
                        <div className={descriptionWrapper()}>
                          <RichTextA11yWrapper field={heroSlide?.fields?.description} />
                        </div>
                        {heroSlide?.fields?.primaryCTA?.value?.text && (
                          <div className={primaryCtaWrapper()}>
                            <Button
                              color={componentVariants.heroHomepage.primaryCta.color}
                              type={componentVariants.heroHomepage.primaryCta.type}
                              label={heroSlide?.fields?.primaryCTA.value.text}
                              tag="a"
                              href={heroSlide.fields.primaryCTA.value.href}
                              gtmEvent={{
                                event: 'cta_click',
                                type: 'primary',
                                'gtm.element.dataset.gtmLinkUrl':
                                  heroSlide.fields.primaryCTA.value.href,
                                'gtm.element.dataset.gtmLinkName':
                                  heroSlide.fields.primaryCTA.value.text,
                                'gtm.element.dataset.gtmDatasourceId': dataSource,
                                'gtm.element.dataset.gtmComponentName': componentName,
                              }}
                            >
                              <LinkWrapper
                                className={primaryCtaLinkWrapper()}
                                field={heroSlide?.fields?.primaryCTA}
                              />
                            </Button>
                            {heroSlide?.fields?.secondaryCTA?.value?.text && (
                              <Button
                                color={componentVariants.heroHomepage.secondaryCta.color}
                                type={componentVariants.heroHomepage.secondaryCta.type}
                                label={heroSlide?.fields?.secondaryCTA.value.text}
                                tag="a"
                                href={heroSlide.fields.secondaryCTA.value.href}
                                gtmEvent={{
                                  event: 'cta_click',
                                  type: 'secondary',
                                  'gtm.element.dataset.gtmLinkUrl':
                                    heroSlide.fields.secondaryCTA.value.href,
                                  'gtm.element.dataset.gtmLinkName':
                                    heroSlide.fields.secondaryCTA.value.text,
                                  'gtm.element.dataset.gtmDatasourceId': dataSource,
                                  'gtm.element.dataset.gtmComponentName': componentName,
                                }}
                              >
                                <LinkWrapper
                                  className={secondaryCtaLinkWrapper()}
                                  field={heroSlide?.fields?.secondaryCTA}
                                />
                              </Button>
                            )}
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </Carousel>
              </div>
              {/* images */}
              <div className={homeHeroRhsWrapper()}>
                <Carousel
                  hasTrack={false}
                  ref={imageRef}
                  options={{
                    arrows: false,
                    autoplay: false,
                    pagination: false,
                    type: 'fade',
                    drag: false,
                    rewind: true,
                    breakpoints: {
                      996: {
                        padding: {
                          left: 0,
                          right: 0,
                        },
                      },
                    },
                  }}
                  carouselClasses={imageCarousel()}
                  trackClasses={imageCarouselTrack()}
                >
                  {heroSlideList.map((heroSlide: Hero, index) => {
                    return (
                      <div className={heroSlideWrapper()} key={index}>
                        <ImageWrapper
                          field={heroSlide?.fields?.desktopImage}
                          layout="fill"
                          priority={true}
                        />
                        {enablePattern?.value && (
                          <>
                            <SVG
                              className={heroSlideSvgSmall()}
                              svg={`Hero/Breakpoint=Small,Brand=${themeName}`}
                            />
                            <SVG
                              className={heroSlideSvgLarge()}
                              svg={`Hero/Breakpoint=Large,Brand=${themeName}`}
                            />
                          </>
                        )}
                      </div>
                    );
                  })}
                </Carousel>
              </div>
            </div>
          </div>
        </Container>
      );
    }
  }

  return <HomepageHeroDefaultComponent {...props} />;
};

export default HomepageHero;
