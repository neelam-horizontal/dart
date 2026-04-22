// Global
import { Link, LinkProps, LinkField, LinkFieldValue } from '@sitecore-jss/sitecore-jss-nextjs';
import NextLink from 'next/link';
import { sendGTMEvent } from '@next/third-parties/google';
import React from 'react';

// Lib
import useExperienceEditor from 'lib/use-experience-editor';
import { GtmEvent } from 'lib/utils/gtm-utils';
import { SiteDomainLocale } from 'lib/graphql-data/domains-query';
import config from 'src/temp/config';

/**
 * This component adds some needed accessibility updates to the JSS Link component
 */

export type LinkWrapperProps = Omit<LinkProps, 'field'> & {
  className?: string;
  field?: LinkField | LinkFieldValue;
  gtmEvent?: GtmEvent;
  srOnlyText?: string;
  suppressLinkText?: boolean;
  suppressNewTabIcon?: boolean;
  ignoreEE?: boolean;
  locale?: string;
};

const INTERNAL_LINK_REGEX = /^\/|^\#/g;

const LinkWrapper = React.forwardRef(
  (
    {
      children,
      className,
      field,
      gtmEvent,
      ref,
      srOnlyText,
      suppressLinkText,
      suppressNewTabIcon,
      ignoreEE,
      showLinkTextWithChildrenPresent = true,
      locale,
      ...props
    }: LinkWrapperProps,
    _ref
  ): JSX.Element => {
    /** @type SiteDomainLocale[] */
    const siteDomains = config?.siteDomains ? JSON.parse(config?.siteDomains) : [];
    const locales = [
      ...new Set([
        ...siteDomains.map((x: SiteDomainLocale) => x.locales ?? []).flat(),
        config.defaultLanguage,
      ]),
    ];

    const isEE = useExperienceEditor();

    if (!field) return <></>;

    const handleOnClick = () => {
      if (!field?.value || !gtmEvent) return;

      const asLinkField = !field.value ? { value: { ...field } } : (field as LinkField);

      const gtmEventInner = {
        ...gtmEvent,
        'gtm.element.dataset.gtmLinkName': asLinkField?.value?.text || asLinkField?.value?.title,
        'gtm.element.dataset.gtmLinkUrl': asLinkField?.value?.href,
      };

      sendGTMEvent(gtmEventInner);
    };

    // Format field as LinkField for consistency
    // const asLinkField = !field.value ? { value: { ...field } } : (field as LinkField);
    // We want to make a copy of the link field so we do not modify the original
    const asLinkField = structuredClone(
      !field.value ? { value: { ...field } } : field
    ) as LinkField;
    const text = suppressLinkText ? '' : asLinkField?.value?.text;
    const target = asLinkField?.value?.target;

    const value = asLinkField.value;

    if (value.href?.startsWith('/')) {
      // Force lowercase links for internal urls
      value.href = value.href?.toLocaleLowerCase();
    }

    locales.map((e) => {
      const href = value?.href?.toLowerCase();
      const replacement = `/${e.toLowerCase()}`;
      if (href?.startsWith(replacement + '/')) {
        value.href = href.replace(replacement + '/', '/');
      } else if (href === replacement) {
        value.href = href.replace(replacement, '/');
      }
    });

    const { href, querystring, anchor } = value;

    // In experience editor, do not pass any children but retain basic styling so that double components do not appear when using <Link>
    if (isEE && !ignoreEE) {
      return (
        <Link
          className={className}
          field={asLinkField}
          internalLinkMatcher={INTERNAL_LINK_REGEX}
          ref={typeof ref !== 'string' ? ref : null}
          showLinkTextWithChildrenPresent={showLinkTextWithChildrenPresent}
          {...props}
        />
      );
    }

    // If no content is present, don't print
    if (
      !suppressLinkText &&
      !asLinkField.value.text &&
      !asLinkField.value.href &&
      !asLinkField.value.anchor
    )
      return <></>;

    return (
      <NextLink
        title={value.title}
        target={value.target}
        className={className}
        aria-label={props['aria-label'] ? props['aria-label'] : text}
        data-component="helpers/a11y/linkwrapper"
        href={{ pathname: href, query: querystring, hash: anchor }}
        key="link"
        locale={locale}
        onClick={() => handleOnClick()}
        ref={typeof ref !== 'string' ? ref : null}
        {...props}
      >
        {showLinkTextWithChildrenPresent && text ? (
          <div dangerouslySetInnerHTML={{ __html: text }} />
        ) : null}
        {children}
        {(target === '_blank' || srOnlyText) && (
          <>
            <span className="sr-only">
              {srOnlyText && srOnlyText}
              {/* Preserve a single space character before SR Tab Text */}
              {target === '_blank' && ' (Opens in a new tab)'}
            </span>
            {/* Icon Goes Here */}
            {!suppressNewTabIcon && target === '_blank' && <span></span>}
          </>
        )}
      </NextLink>
    );
  }
);

LinkWrapper.displayName = 'LinkWrapper';

export default LinkWrapper;
