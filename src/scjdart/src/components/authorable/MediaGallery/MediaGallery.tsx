// Global
import { ImageField, Item, Text } from '@sitecore-jss/sitecore-jss-nextjs';
import React, { createRef, useEffect, useState } from 'react';
import { tv } from 'tailwind-variants';

// Lib
import { ComponentProps } from 'lib/component-props';
import { CompositeComponents } from 'lib/templates/Feature.Dart.model';
import { useTheme } from 'lib/context/ThemeContext';

// Local
import MediaGalleryCarousel from 'components/authorable/Carousel/MediaGalleryCarousel';
import Button from 'helpers/Button/Button';
import ImageWrapper from 'helpers/ImageWrapper/ImageWrapper';
import RichTextA11yWrapper from 'helpers/RichTextA11yWrapper/RichTextA11yWrapper';
import SVG from 'helpers/SVG/SVG';

type GalleryOrientation = 'Default' | 'MasonryHorizontal' | 'MasonryVertical';

export type MediaGalleryProps = ComponentProps &
  CompositeComponents.MediaGallery.MediaGallerySlideList;

const tailwindVariants = tv({
  compoundSlots: [
    {
      slots: [
        'galleryImage',
        'galleryImageMiddleCol',
        'galleryImageWrapper',
        'galleryImageWrapperMiddleCol',
      ],
      class: ['rounded-themes-radius-large-image'],
    },
  ],
  slots: {
    base: [
      'py-components-media-gallery-spacing-small-padding-y',
      'px-components-media-gallery-spacing-small-padding-x',
      'md:py-components-media-gallery-spacing-large-padding-y',
      'md:px-components-media-gallery-spacing-large-padding-x',
    ],
    description: [],
    galleryColumn: ['flex'],
    galleryImage: ['object-cover', 'w-full'],
    galleryImageMiddleCol: ['aspect-square', 'object-cover', 'w-full'],
    galleryImageWrapper: [],
    galleryImageWrapperMiddleCol: ['basis-full'],
    galleryWrapper: ['flex'],
    lightbox: [
      'bg-components-lightbox-color-overlay-bg',
      'max-md:gap-spacing-spacing-6',
      'fixed',
      'h-full',
      'inset-0',
      'w-full',
      'z-[100]',
      'flex',
      'flex-col',
      'overflow-scroll',
      'md:pb-[40px]',
    ],
    lightboxButton: [
      'max-md:py-[0.7rem]',
      'max-md:px-[0.7rem]',
      'max-md:h-[40px]',
      'max-md:w-[40px]',
      'max-md:min-h-[40px]',
      'md:w-[40px]',
    ],
    lightboxButtonWrapper: ['self-end', 'pt-4', 'pr-4', 'md:pt-[40px]', 'md:pr-[40px]'],
    mediaGalleryCarouselWrapper: [
      'flex',
      'flex-col',
      'justify-center',
      'md:justify-start',
      'align-center',
      'gap-spacing-spacing-3',
      'md:gap-components-product-card-spacing-large-title-margin-bottom',
      'px-[24px]',
      'md:px-0',
    ],
    pattern: [],
    primaryCTAWrapper: ['md:self-center'],
    topDescription: [
      'font-bodSans-medium',
      'leading-bodSans-medium',
      'text-bodSans-medium',
      'text-components-media-gallery-color-body',
    ],
    topTitle: [
      'font-header-large-large',
      'leading-header-large-large',
      'text-header-large-large',
      'text-components-media-gallery-color-title',
    ],
    topTitleContentWrapper: [
      'flex',
      'flex-col',
      'md:flex-row',
      'gap-components-top-title-spacing-small-body-margin-bottom',
      'md:gap-components-top-title-spacing-large-body-margin-right',
      'justify-between',
    ],
    topTitleTextWrapper: [
      'flex',
      'flex-col',
      'gap-components-top-title-spacing-small-title-margin-bottom',
      'md:gap-components-top-title-spacing-large-title-margin-bottom',
    ],
    topTitleWrapper: [
      'flex',
      'flex-col',
      'gap-components-top-title-spacing-large-body-margin-bottom',
      'pb-components-top-title-spacing-large-body-margin-bottom',
    ],
  },
  variants: {
    orientation: {
      Default: {
        galleryColumn: [
          'basis-full',
          'gap-x-components-media-gallery-spacing-small-gallery-default-container-grid-gap-x',
          'md:gap-x-components-media-gallery-spacing-large-gallery-default-container-grid-gap-x',
        ],
        galleryImage: ['aspect-square'],
        galleryImageWrapper: ['basis-4/12'],
        galleryWrapper: [
          'flex-wrap',
          'gap-y-components-media-gallery-spacing-small-gallery-default-container-grid-gap-y',
          'md:gap-y-components-media-gallery-spacing-large-gallery-default-container-grid-gap-y',
        ],
      },
      MasonryHorizontal: {
        galleryColumn: [
          'basis-full',
          'gap-x-components-media-gallery-spacing-small-gallery-masonry-horizontal-container-grid-gap-x',
          'md:gap-x-components-media-gallery-spacing-large-gallery-masonry-horizontal-container-grid-gap-x',
        ],
        galleryImage: ['aspect-[4/3]'],
        galleryImageWrapper: ['basis-full'],
        galleryWrapper: [
          'flex-row',
          'flex-wrap',
          'gap-y-components-media-gallery-spacing-small-gallery-masonry-horizontal-container-grid-gap-y',
          'md:gap-y-components-media-gallery-spacing-large-gallery-masonry-horizontal-container-grid-gap-y',
        ],
      },
      MasonryVertical: {
        galleryColumn: [
          'content-start',
          'flex-1',
          'flex-wrap',
          'gap-y-components-media-gallery-spacing-small-gallery-masonry-vertical-container-grid-gap-y',
          'md:gap-y-components-media-gallery-spacing-large-gallery-masonry-vertical-container-grid-gap-y',
        ],
        galleryImage: ['aspect-[3/4]'],
        galleryImageWrapper: ['basis-full'],
        galleryWrapper: [
          'flex-row',
          'gap-x-components-media-gallery-spacing-small-gallery-masonry-vertical-container-grid-gap-x',
          'md:gap-x-components-media-gallery-spacing-large-gallery-masonry-vertical-container-grid-gap-x',
        ],
      },
    },
  },
});

interface RenderSlideProps {
  mediaGallerySlide?: CompositeComponents.MediaGallery.MediaGallerySlide & Item;
  imageClassName?: string;
  wrapperClassName?: string;
  onClick: (arg0: string) => void;
}

interface RenderSlidesProps {
  mediaSlides?: CompositeComponents.MediaGallery.MediaGallerySlideList[] & Item[];
  galleryOrientation?: string;
  toggleLightBox: (arg0: string) => void;
}

const RenderSlide = (props: RenderSlideProps): JSX.Element => {
  const { mediaGallerySlide, imageClassName, wrapperClassName, onClick } = props || {};

  if (!mediaGallerySlide) return <></>;

  return (
    <a
      href="#"
      className={wrapperClassName}
      onClick={(e) => {
        e.preventDefault();
        onClick(mediaGallerySlide.id as string);
      }}
    >
      <ImageWrapper
        className={imageClassName}
        field={mediaGallerySlide?.fields?.image as ImageField}
      />
    </a>
  );
};

const RenderSlides = (props: RenderSlidesProps): JSX.Element => {
  const { galleryOrientation, mediaSlides, toggleLightBox } = props;
  const {
    galleryColumn,
    galleryImage,
    galleryImageMiddleCol,
    galleryImageWrapper,
    galleryImageWrapperMiddleCol,
  } = tailwindVariants({
    orientation: galleryOrientation as GalleryOrientation,
  });
  const [customMediaSlideOrder, setCustomMediaSlideOrder] = useState<Item[] | Item[][]>([]);
  const chunkArray = (array: Item[], size: number) => {
    return array.reduce(
      (acc, _, i) => (i % size ? acc : [...acc, array.slice(i, i + size)]),
      [] as Item[][]
    );
  };

  useEffect(() => {
    if (galleryOrientation !== 'Default' && mediaSlides) {
      setCustomMediaSlideOrder(mediaSlides);
    }

    if (galleryOrientation === 'Default' && mediaSlides) {
      setCustomMediaSlideOrder(chunkArray(mediaSlides, 3));
    }
  }, [galleryOrientation, mediaSlides]);

  return (
    <>
      {customMediaSlideOrder && galleryOrientation && galleryOrientation !== 'Default' ? (
        <>
          <div className={galleryColumn()}>
            {customMediaSlideOrder.slice(0, 2).map((mediaGallerySlide) => (
              <React.Fragment key={!Array.isArray(mediaGallerySlide) ? mediaGallerySlide?.id : ''}>
                <RenderSlide
                  key={!Array.isArray(mediaGallerySlide) ? mediaGallerySlide?.id : ''}
                  wrapperClassName={galleryImageWrapper()}
                  imageClassName={galleryImage()}
                  mediaGallerySlide={mediaGallerySlide as Item}
                  onClick={toggleLightBox}
                />
              </React.Fragment>
            ))}
          </div>
          <div className={galleryColumn()}>
            {customMediaSlideOrder.slice(2, 5).map((mediaGallerySlide) => (
              <React.Fragment key={!Array.isArray(mediaGallerySlide) ? mediaGallerySlide?.id : ''}>
                <RenderSlide
                  key={!Array.isArray(mediaGallerySlide) ? mediaGallerySlide?.id : ''}
                  wrapperClassName={galleryImageWrapperMiddleCol()}
                  imageClassName={galleryImageMiddleCol()}
                  mediaGallerySlide={mediaGallerySlide as Item}
                  onClick={toggleLightBox}
                />
              </React.Fragment>
            ))}
          </div>
          <div className={galleryColumn()}>
            {customMediaSlideOrder.slice(5).map((mediaGallerySlide) => (
              <React.Fragment key={!Array.isArray(mediaGallerySlide) ? mediaGallerySlide?.id : ''}>
                <RenderSlide
                  key={!Array.isArray(mediaGallerySlide) ? mediaGallerySlide?.id : ''}
                  wrapperClassName={galleryImageWrapper()}
                  imageClassName={galleryImage()}
                  mediaGallerySlide={mediaGallerySlide as Item}
                  onClick={toggleLightBox}
                />
              </React.Fragment>
            ))}
          </div>
        </>
      ) : (
        <>
          {customMediaSlideOrder.map((mediaGallerySlideGroup, i: number) => (
            <div className={galleryColumn()} key={i}>
              {Array.isArray(mediaGallerySlideGroup) &&
                mediaGallerySlideGroup.map((mediaGallerySlide) => (
                  <React.Fragment
                    key={!Array.isArray(mediaGallerySlide) ? mediaGallerySlide?.id : ''}
                  >
                    <RenderSlide
                      key={mediaGallerySlide.id}
                      wrapperClassName={galleryImageWrapper()}
                      imageClassName={galleryImage()}
                      mediaGallerySlide={mediaGallerySlide}
                      onClick={toggleLightBox}
                    />
                  </React.Fragment>
                ))}
              {Array.isArray(mediaGallerySlideGroup) && mediaGallerySlideGroup.length < 3 && (
                <>
                  {Array.from({ length: Math.max(3 - mediaGallerySlideGroup.length, 0) }).map(
                    (_, index) => (
                      <div key={index} className={galleryImageWrapper()}></div>
                    )
                  )}
                </>
              )}
            </div>
          ))}
        </>
      )}
    </>
  );
};

const MediaGallery = (props: MediaGalleryProps): JSX.Element => {
  const { description, enablePattern, mediaGallerySlides, primaryCTA, title } = props?.fields ?? {};
  const { galleryOrientation } = props?.params ?? ({} as GalleryOrientation);
  const { componentName, dataSource } = props?.rendering || {};

  const {
    base,
    galleryWrapper,
    lightbox,
    lightboxButton,
    lightboxButtonWrapper,
    mediaGalleryCarouselWrapper,
    primaryCTAWrapper,
    topDescription,
    topTitle,
    topTitleContentWrapper,
    topTitleTextWrapper,
    topTitleWrapper,
  } = tailwindVariants({
    orientation: galleryOrientation as GalleryOrientation,
  });
  const { themeName } = useTheme();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const lightboxRef = createRef<HTMLDivElement>();

  const toggleLightBox = (galleryImageIndex: string) => {
    const index = mediaGallerySlides?.findIndex((slide) => slide.id === galleryImageIndex);
    setLightboxOpen(!lightboxOpen);
    setScroll(!lightboxOpen);
    setSlideIndex(index as number);
  };

  const setScroll = (toSet: boolean) => {
    if (toSet) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      toggleLightBox('');
    }
  };

  const handleTabKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const focusableElements = lightboxRef.current?.querySelectorAll(
      'button:not([tabindex="-1"]), a[href]:not([tabindex="-1"])'
    );

    if (!focusableElements || focusableElements.length === 0) {
      return;
    }

    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstElement) {
        // If shift + tab and currently focused on the first element, move focus to the last element
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        // If tab and currently focused on the last element, move focus to the first element
        e.preventDefault();
        firstElement.focus();
      }
    }
  };

  useEffect(() => {
    if (lightboxRef.current) {
      lightboxRef.current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxOpen]);

  const [customMediaSlideOrder, setCustomMediaSlideOrder] = useState<Item[]>([]);
  const [mediaSlides, setMediaSlides] = useState<Item[]>([]);

  useEffect(() => {
    if (mediaGallerySlides) {
      if (galleryOrientation !== 'Default') {
        const mediaSlidesCopy = [...mediaGallerySlides];
        if (mediaSlidesCopy.length > 7) {
          mediaSlidesCopy?.splice(7);
        }

        if (galleryOrientation === 'MasonryVertical') {
          const customSort = [0, 3, 1, 4, 6, 2, 5];
          setCustomMediaSlideOrder(customSort?.map((i) => mediaSlidesCopy[i]));
        } else {
          setCustomMediaSlideOrder(mediaSlidesCopy);
        }
        setMediaSlides(mediaSlidesCopy);
      }

      if (galleryOrientation === 'Default') {
        setCustomMediaSlideOrder([...mediaGallerySlides]);
        setMediaSlides(mediaGallerySlides);
      }
    }
  }, [mediaGallerySlides, galleryOrientation]);

  if (!props.fields) return <>Media Gallery Component</>;
  // Unique id for component
  const id = props.params.RenderingIdentifier;
  return (
    <div className={base()} data-component="authorable/mediagallery" id={id ? id : undefined}>
      <div className={topTitleWrapper()}>
        <div className={topTitleContentWrapper()}>
          <div className={topTitleTextWrapper()}>
            <Text className={topTitle()} encode={false} field={title} tag="h2" />
            <RichTextA11yWrapper className={topDescription()} field={description} />
          </div>
          {primaryCTA?.value.text && (
            <div className={primaryCTAWrapper()}>
              <Button
                tag="a"
                type="outline"
                label={primaryCTA?.value.text}
                href={primaryCTA?.value.href}
                target={primaryCTA?.value?.target}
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
        {enablePattern && enablePattern.value && <SVG svg={`MediaGallery/Brand=${themeName}`} />}
      </div>
      <div className={galleryWrapper()}>
        <RenderSlides
          galleryOrientation={galleryOrientation}
          mediaSlides={customMediaSlideOrder}
          toggleLightBox={toggleLightBox}
        />
      </div>
      {lightboxOpen && customMediaSlideOrder && (
        <div
          ref={lightboxRef}
          className={lightbox()}
          onKeyDown={(e) => {
            handleKeyPress(e);
            handleTabKey(e);
          }}
        >
          <div className={lightboxButtonWrapper()}>
            <Button
              childClass={lightboxButton()}
              type="outline"
              iconLeft="close"
              onClick={() => {
                setLightboxOpen(!lightboxOpen);
                setScroll(!lightboxOpen);
              }}
            />
          </div>
          <div className={mediaGalleryCarouselWrapper()}>
            <MediaGalleryCarousel slideIndex={slideIndex} slides={mediaSlides} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaGallery;
